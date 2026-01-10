import Page from "@/app/components/Page/Page";
import QuizBlock from "@/app/components/QuizBlock/QuizBlock";
import { generateFromPrompt } from "@/app/lib/serverActions/generateStory";
import { getPrompt } from "@/app/utils/prompts";
import { storyMocks } from "@/mockData";

async function Quiz({ params }: { params: Promise<{ storyid: string }> }) {
  const { storyid } = await params;

  const story = storyMocks.find((s) => s.id === storyid)!;

  const prompt = getPrompt("generateQuestions", {
    story: story.storyBody,
    numQuestions: 5,
  });
  const questionsRes = await generateFromPrompt(prompt);
  const questionsArray = Object.values(questionsRes).filter(
    (item) => item && item.question && Array.isArray(item.options)
  );

  console.log("Generated Questions:", questionsArray);

  return (
    <div>
      <Page title={story?.title}>
        <div className="prose prose-lg max-w-none">
          <h2>Quiz for "{story?.title}"</h2>
          <ol className="list-decimal ml-6">
            <QuizBlock questions={questionsArray} />
          </ol>
        </div>
      </Page>
    </div>
  );
}

export default Quiz;
