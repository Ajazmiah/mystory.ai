export interface Story {
    title: string;
    body: string;
}
export interface StoryPromptProps {
    age: number;
    genre: string;
    numCharacters: number;
    mainCharacterName?: string;
    numPages: number;
  }

  export interface QuestionPromptProps {
    numQuestions: number;
  }

  export interface Questions {
    questions: {
      question: string;
      options: string[];
    }[];
  }