import { QuestionPromptProps, StoryPromptProps } from "../types/types";

type PromptType = "generateStory" | "generateQuestions";
export type Prompt = { instructions: string; input: string };

export const WORDS_PER_PAGE = 400;

export function getPrompt(type: "generateStory", props: StoryPromptProps): Prompt;
export function getPrompt(type: "generateQuestions", props: QuestionPromptProps): Prompt;
export function getPrompt(
  type: PromptType,
  props: StoryPromptProps | QuestionPromptProps
): Prompt {
  switch (type) {
    case "generateStory": {
      const { age, genre, numCharacters, mainCharacterName, numPages } =
        props as StoryPromptProps;

      return {
        instructions: `
You are a children's book author. You write warm, imaginative stories that are safe for kids.

Rules:
- Tone: positive, gentle, imaginative.
- Never include violent, romantic, political, or adult content.
- Match vocabulary and sentence length to the reader's age.
- Write in a book-like style with a blank line between paragraphs.
- Give the story a short, catchy title.
`.trim(),
        input: `
Write a story with these details:
- Reader age: ${age}
- Genre: ${genre}
- Number of main characters: ${numCharacters}
- Main character name: ${mainCharacterName || "choose a cute name"}
- Length: ${numPages} pages, about ${WORDS_PER_PAGE} words per page

Return the story as ${numPages} separate pages, one entry per page.
Each page should end at a natural break (end of a paragraph or scene), and the story should finish on the last page.
`.trim(),
      };
    }

    case "generateQuestions": {
      const { numQuestions, story } = props as QuestionPromptProps;

      return {
        instructions: `
You write reading-comprehension quizzes for children's stories.

Rules:
- Every question must be answerable from the story alone.
- Each question has exactly 4 options and exactly one correct answer.
- Use simple wording a young reader can understand.
- Vary which position holds the correct answer.
`.trim(),
        input: `
Write ${numQuestions} multiple choice questions about this story.

<story>
${story}
</story>
`.trim(),
      };
    }

    default:
      throw new Error("Invalid prompt type");
  }
}
