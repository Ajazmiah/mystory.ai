export interface Story {
  id: string;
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
  story: string;
  numQuestions: number;
}

export interface Questions {
  questions: {
    question: string;
    options: string[];
  }[];
}

export interface Question {

  question: string;
  options: string[];

}