import { callOpenAi } from "@/app/utils/openAIApiCall";
import { getPrompt } from "@/app/utils/prompts";
import { quizOutputSchema, storyOutputSchema, StoryOutput } from "@/app/utils/schema";
import { Question, StoryPromptProps } from "@/app/types/types";

const TOKENS_PER_PAGE = 600; // ~300 words ≈ 400 tokens, plus headroom

export async function generateStory(props: StoryPromptProps): Promise<StoryOutput> {
  const { instructions, input } = getPrompt("generateStory", props);

  return callOpenAi({
    instructions,
    input,
    schema: storyOutputSchema,
    schemaName: "story",
    maxOutputTokens: props.numPages * TOKENS_PER_PAGE + 300,
  });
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
