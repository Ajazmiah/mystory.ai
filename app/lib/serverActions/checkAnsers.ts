"use server"
import { AnswersYouChoose } from './../../types/types';
import { supabase } from '../supabase';
import {Questions, QuestionAnswers } from "@/app/types/types";




const getQuestions = async (storyId: string) => {
    const { data, error } = await supabase
        .from("stories")
        .select("questions")
        .eq("id", storyId)
        .single<Questions>();

    if (error) {
        console.error(error);
        return null;
    }
    return data?.questions;
};



export async function checkAnswers(answers: QuestionAnswers, storyId: string) {

    const questions = await getQuestions(storyId);

    let score = 0;
    let answersYouChose: AnswersYouChoose[] = [];
    const numberofQuestions = questions?.length; // 5 
    const eachQuestionPoint = 100 / numberofQuestions!



    questions?.forEach((q: any) => {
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