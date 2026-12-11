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

    // No saved quiz for this story → nothing to grade against.
    if (!questions || questions.length === 0) {
        throw new Error("This story doesn't have a quiz yet.");
    }

    // Only grade a finished quiz. Without this, calling checkAnswers({}, storyId)
    // would return every correct answer without taking the quiz.
    const allAnswered = questions.every(
        (q) => q.id !== undefined && q.options.includes(answers[q.id])
    );
    if (!allAnswered) {
        throw new Error("Answer every question before checking.");
    }

    let score = 0;
    let answersYouChose: AnswersYouChoose[] = [];
    const numberofQuestions = questions.length; // 5
    const eachQuestionPoint = 100 / numberofQuestions



    questions?.forEach((q: any) => {
        const userAnswer = answers[q.id];
        if (userAnswer && userAnswer === q.correct_answer) {
            score += eachQuestionPoint;
        }
        answersYouChose.push({
            id: q.id,
            question: q.question,
            yourAnswer: userAnswer,
            // No correct answer here: it would reach the browser and
            // make "Try again" pointless.
            isCorrect: userAnswer === q.correct_answer
        });
    });

    return { score, answersYouChose };

}