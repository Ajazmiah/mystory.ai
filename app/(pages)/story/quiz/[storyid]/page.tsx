import Page from "@/app/components/Page/Page";
import QuizBlock from "@/app/components/QuizBlock/QuizBlock";
import { generateFromPrompt } from "@/app/lib/serverActions/generateStory";
import { getPrompt } from "@/app/utils/prompts";
import { Question } from "@/app/types/types";

import { storyMocks } from "@/mockData";

async function Quiz({ params }: { params: Promise<{ storyid: string }> }) {
  const { storyid } = await params;

  const story = storyMocks.find((s) => s.id === storyid)!;
  // GET THE STORIES FROM stories.json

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
      ...q
    }))
  };

  const questionWithOutCorrectAnswers = questionsArray.map(({ question, options }, i) => ({
   [storyid]: {
      id: `q${i + 1}`,
      question,
      options
    }
  }));

  

  const res = await fetch('http://localhost:3000/api/questions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id:storyid,
      questions: formattedQuestions,
    }),
  });
  

  

  console.log("Story ID:", formattedQuestions);
  

  console.log("Generated Questions:", questionWithOutCorrectAnswers);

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
