export interface Story {
  openAiStoryId: string;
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



export interface Question {

  id?: string;
  question: string;
  options: string[];

}

export interface Questions {
  questions: Question[];
}