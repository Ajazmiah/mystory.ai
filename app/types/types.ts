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
export interface QuestionAnswers  {
  [questionId: string]: string;
};


export interface Question {

  id?: string;
  question: string;
  options: string[];
  correct_answer: string;

}

export interface Questions {
  questions: Question[];
}

export interface QuizAnswer {

  [questionId: string]: string;
}

export type AnswersYouChoose = {
  id: string,
  yourAnswer: string;
  corrrectAnswer: string;
  isCorrect: boolean,
  question: string
}