"use server"
import { AnswersYouChoose } from './../../types/types';
import fs from 'fs/promises';
import path from 'path';


type QuestionAnswers = {
    [questionId: string]: string;
  };



  const getQuestions = async () => {
    const DATA_PATH = path.join(process.cwd(), 'data/questions.json');
    const file = await fs.readFile(DATA_PATH, 'utf-8');
    return JSON.parse(file);
  }
 

export async function checkAnswers(answers: QuestionAnswers, storyId: string) {
    const allQuestions = await getQuestions();
    const storyQuestions = allQuestions[storyId];

    let score = 0;
    let answersYouChose: AnswersYouChoose[] = [];
    const numberofQuestions = storyQuestions.length; // 5 
    const eachQuestionPoint  = 100 / numberofQuestions



    storyQuestions.forEach((q: any) => {
        const userAnswer = answers[q.id];
        if (userAnswer && userAnswer === q.correct_answer) {
            score += eachQuestionPoint;
        }
        answersYouChose.push({
            id: q.id,
            question: q.question,
            yourAnswer: userAnswer,
            corrrectAnswer: q.correct_answer,
            isCorrect: userAnswer === q.correct_answer
        });
    });

    return { score, answersYouChose };

}