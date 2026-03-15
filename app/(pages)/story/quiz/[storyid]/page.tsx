import Page from "@/app/components/Page/Page";
import QuizBlock from "@/app/components/QuizBlock/QuizBlock";
import { generateFromPrompt } from "@/app/lib/serverActions/generateStory";
import { getPrompt } from "@/app/utils/prompts";
import { Question, Story } from "@/app/types/types";
import fs from "fs/promises";
import path from "path";
import { supabase } from "@/app/lib/supabase";

async function Quiz({ params }: { params: Promise<{ storyid: string }> }) {
  const { storyid } = await params;

  // GET THE STORIES FROM stories.json
  // const DATA_PATH = path.join(process.cwd(), "data/stories.json");
  // const file = await fs.readFile(DATA_PATH, "utf-8");
  // const data = JSON.parse(file);
  // const story = data.find((s: Story) => s.id === storyid)!;

  const { data:storyBody, error } = await supabase
    .from("stories")
    .select("body, id, title")
    .eq("id", storyid)
    .single();

    console.log("BODYY", storyBody)



  // - TODO// if the story does not have generated questions than generate questions
  const prompt = getPrompt("generateQuestions", {
    story: storyBody?.body,
    numQuestions: 5,
  });

  const questionsRes = await generateFromPrompt(prompt);
  const questionsArray: Question[] = Object.values(questionsRes).filter(
    (item) => item && item.question && Array.isArray(item.options)
  );

  console.log(questionsArray)

   

  const formattedQuestions = {
    [storyid]: questionsArray.map((q: Question, i: number) => ({
      id: `q${i + 1}`,
      ...q,
    })),
  };

  await supabase.from('stories').update({questions: questionsArray}).eq("id",storyid ).single();

  console.log('formatted', formattedQuestions)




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
