import { QuestionPromptProps, StoryPromptProps } from "../types/types";

type PromptType = "generateStory" | "generateQuestions";


export function getPrompt(
    type: "generateStory",
    props: StoryPromptProps
  ): string;
  
  export function getPrompt(
    type: "generateQuestions",
    props: QuestionPromptProps
  ): string;
  
  export function getPrompt(
    type: PromptType,
    props: StoryPromptProps | QuestionPromptProps
  ): string {
    switch (type) {
      case "generateStory": {
        const {
          age,
          genre,
          numCharacters,
          mainCharacterName,
          numPages,
        } = props as StoryPromptProps;
  
        return `
  You are a book writer who writes novels. I need you to write a short book for children. The requirements are outlined below. Follow them exactly.
  
  Requirements:
  - Age: The book should be for a ${age} year old reading level
  - Title: Have a title for the book
  - Genre: the story line should be about ${genre}
  - Number of main characters: ${numCharacters}
  - Main character name: ${mainCharacterName || "You can choose a cute name"}
  - Tone: positive, gentle, imaginative, safe for kids
  - Length: The book should be ${numPages} pages long. 1 page should have 1700 characters
  - Produce at least ${1700 * numPages} characters of output
  - Avoid: violent, romantic, political, or adult content
  - Make the story engaging and age appropriate
  - Use good paragraph separation and a book-like style
  
  Return ONLY valid JSON in this format:
  
  {
    "title": "Your story title",
    "body": "Full story text here..."
  }
        `;
      }
  
      case "generateQuestions": {
        const { numQuestions } = props as QuestionPromptProps;
  
        return `
  Based on the provided story, generate ${numQuestions} multiple choice questions.
  
  Return ONLY valid JSON in this format:
  
  [
    {
      "question": "Question text here",
      "options": [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ]
    }
  ]
        `;
      }
  
      default:
        throw new Error("Invalid prompt type");
    }
  }
  