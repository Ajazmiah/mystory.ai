export interface Story {
  id: string;
  title: string;
  body: string;
}
export interface StoryPromptProps {
  age: number;
  numCharacters: number;
  mainCharacterName?: string;
  /** Names for characters 2..n, in order; empty strings mean "pick one". */
  characterNames?: string[];
  /** The reader's own short description of the story they want (required). */
  description: string;
  numPages: number;
}

export interface QuestionPromptProps {
  story: string;
  numQuestions: number;
}

export interface SafetyPromptProps {
  /** The reader's story idea to check before writing. */
  description: string;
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
  isCorrect: boolean,
  question: string
}