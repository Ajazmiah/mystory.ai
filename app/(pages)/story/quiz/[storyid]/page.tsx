import Page from "@/app/components/Page/Page";
import QuizBlock from "@/app/components/QuizBlock/QuizBlock";
import { generateQuestions } from "@/app/lib/serverActions/generateStory";
import { supabase } from "@/app/lib/supabase";
import { notFound } from "next/navigation";

async function Quiz({ params }: { params: Promise<{ storyid: string }> }) {
  const { storyid } = await params;

  const { data: storyBody } = await supabase
    .from("stories")
    .select("body, id, title")
    .eq("id", storyid)
    .single();

  if (!storyBody) notFound();

  // - TODO// if the story does not have generated questions than generate questions
  const questions = await generateQuestions(storyBody.body);

  // Strip correct answers before sending to the client
  const formattedQuestions = questions.map(({ correct_answer, ...rest }) => rest);

  await supabase.from("stories").update({ questions }).eq("id", storyid);

  return (
    <div>
      <Page title={`Quiz on ${storyBody?.title}`}>
        <div className="prose prose-lg max-w-none">
          <ol className="list-decimal ml-6">
            <QuizBlock questions={formattedQuestions} storyId={storyBody?.id} />
          </ol>
        </div>
      </Page>
    </div>
  );
}

export default Quiz;
