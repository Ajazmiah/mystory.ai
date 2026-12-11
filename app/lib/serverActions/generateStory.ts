import { callOpenAi } from "@/app/utils/openAIApiCall";
import { getPrompt } from "@/app/utils/prompts/prompts";
import { joinStoryPages } from "@/app/utils/storyPages";
import { quizOutputSchema, storyOutputSchema, StoryOutput } from "@/app/utils/schema";
import { Question, StoryPromptProps } from "@/app/types/types";

const TOKENS_PER_PAGE = 600; // ~300 words ≈ 400 tokens, plus headroom

export async function generateStory(props: StoryPromptProps): Promise<StoryOutput> {
  const { instructions, input } = getPrompt("generateStory", props);

  const story = await callOpenAi({
    instructions,
    input,
    schema: storyOutputSchema(props.numPages),
    schemaName: "story",
    maxOutputTokens: props.numPages * TOKENS_PER_PAGE + 300,
  });

  return { title: story.title, body: joinStoryPages(story.pages) };
}

export async function generateQuestions(story: string, numQuestions = 5): Promise<Required<Question>[]> {
  const { instructions, input } = getPrompt("generateQuestions", { story, numQuestions });

  const quiz = await callOpenAi({
    instructions,
    input,
    schema: quizOutputSchema,
    schemaName: "quiz",
    maxOutputTokens: 1500,
  });

  // Convert index → answer text so the DB, QuizBlock and checkAnswers keep working unchanged
  return quiz.questions.map((q, i) => ({
    id: `q${i + 1}`,
    question: q.question,
    options: q.options,
    correct_answer: q.options[q.correct_index],
  }));
}
