import Page from "@/app/components/Page/Page";
import QuizBlock from "@/app/components/QuizBlock/QuizBlock";
import { generateQuestions } from "@/app/lib/serverActions/generateStory";
import { supabase } from "@/app/lib/supabase";
import { notFound } from "next/navigation";
import { Question } from "@/app/types/types";

type StoredQuestion = Required<Question>;

/**
 * Returns the story's saved quiz, or creates it with OpenAI the first time.
 * `questions` being non-null in the DB is what "this story has a quiz" means.
 */
async function getOrCreateQuestions(
  storyId: string,
  storyText: string,
  saved: StoredQuestion[] | null
): Promise<StoredQuestion[]> {
  if (saved && saved.length > 0) return saved; // quiz exists → no OpenAI call

  const questions = await generateQuestions(storyText);

  // Only save if nobody else saved a quiz in the meantime (e.g. two tabs
  // opening the quiz at once), so we never overwrite questions someone is answering.
  const { data: updated, error } = await supabase
    .from("stories")
    .update({ questions })
    .eq("id", storyId)
    .is("questions", null)
    .select("questions")
    .maybeSingle();

  if (error) {
    throw new Error(`Couldn't save the quiz (Supabase ${error.code}).`);
  }
  if (updated) return questions;

  // Another request won the race: use the quiz it saved so grading matches.
  const { data: existing, error: readError } = await supabase
    .from("stories")
    .select("questions")
    .eq("id", storyId)
    .single();

  if (readError || !existing?.questions) {
    throw new Error("Couldn't load the saved quiz.");
  }
  return existing.questions;
}

async function Quiz({ params }: { params: Promise<{ storyid: string }> }) {
  const { storyid } = await params;

  const { data: story } = await supabase
    .from("stories")
    .select("id, title, body, questions")
    .eq("id", storyid)
    .single();

  if (!story) notFound();

  const questions = await getOrCreateQuestions(
    storyid,
    story.body,
    story.questions
  );

  // Send only the fields the quiz needs. Listing what's allowed (instead of
  // removing correct_answer) means any field added later stays on the server.
  const formattedQuestions = questions.map(({ id, question, options }) => ({
    id,
    question,
    options,
  }));

  return (
    <Page title={story.title} eyebrow="Quiz time">
      <QuizBlock questions={formattedQuestions} storyId={story.id} />
    </Page>
  );
}

export default Quiz;
