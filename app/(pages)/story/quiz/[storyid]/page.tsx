import Page from "@/app/components/Page/Page";
import QuizBlock from "@/app/components/QuizBlock/QuizBlock";
import { generateFromPrompt } from "@/app/lib/serverActions/generateStory";
import { getPrompt } from "@/app/utils/prompts";
import { Question, Story } from "@/app/types/types";
import fs from "fs/promises";
import path from "path";


async function Quiz({ params }: { params: Promise<{ storyid: string }> }) {
  const { storyid } = await params;

  // GET THE STORIES FROM stories.json
  const DATA_PATH = path.join(process.cwd(), "data/stories.json");
  const file = await fs.readFile(DATA_PATH, "utf-8");
  const data = JSON.parse(file);
  const story = data.find((s: Story) => s.id === storyid)!;

  const prompt = getPrompt("generateQuestions", {
    story: story.body,
    numQuestions: 5,
  });

  const questionsRes = await generateFromPrompt(prompt);
  const questionsArray: Question[] = Object.values(questionsRes).filter(
    (item) => item && item.question && Array.isArray(item.options)
  );

  const formattedQuestions = {
    [storyid]: questionsArray.map((q: Question, i: number) => ({
      id: `q${i + 1}`,
      ...q,
    })),
  };

  const questionWithOutCorrectAnswers = questionsArray.map(
    ({ question, options }, i) => ({
      [storyid]: {
        id: `q${i + 1}`,
        question,
        options,
      },
    })
  );

  const res = await fetch("http://localhost:3000/api/questions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: storyid,
      questions: formattedQuestions,
    }),
  });

  return (
    <div>
      <Page title={story?.title}>
        <div className="prose prose-lg max-w-none">
          <h2>Quiz for "{story?.title}"</h2>
          <ol className="list-decimal ml-6">
            <QuizBlock questions={formattedQuestions} storyId={storyid} />
          </ol>
        </div>
      </Page>
    </div>
  );
}

export default Quiz;
