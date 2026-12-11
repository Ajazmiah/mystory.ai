import { QuestionPromptProps, StoryPromptProps } from "../types/types";
import { AUTO_GENRE } from "./storyLimits";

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
      const { age, genre, numCharacters, mainCharacterName, characterNames = [], description, numPages } =
        props as StoryPromptProps;
      const otherCharacters = Array.from({ length: numCharacters - 1 }, (_, i) => {
        const name = characterNames[i];
        return `- Character ${i + 2} name: ${name || "choose a cute name"}`;
      }).join("\n");

      // "Auto" isn't a real theme: tell the AI to work it out from the idea instead.
      const themeLine =
        genre !== AUTO_GENRE
          ? `- What it's about: ${genre}`
          : description
            ? "- What it's about: decide this yourself from the reader's story idea below"
            : "- What it's about: your choice, surprise the reader";

      return {
        instructions: `
You are a children's book author. You write warm, imaginative stories that are safe for kids.

Rules:
- Tone: positive, gentle, imaginative.
- Never include violent, romantic, political, or adult content.
- Sad stories are allowed, but keep them gentle and always end with comfort and hope.
- Match vocabulary and sentence length to the reader's age.
- Write in a book-like style with a blank line between paragraphs.
- Give the story a short, catchy title.
`.trim(),
        input: `
Write a story with these details:
- Reader age: ${age}
${themeLine}
- Number of main characters: ${numCharacters}
- Main character name: ${mainCharacterName || "choose a cute name"}
${otherCharacters}
${description ? `- Story idea from the reader: ${description}` : ""}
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
