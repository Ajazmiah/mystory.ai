'use server';
import { getPrompt } from "@/app/utils/prompts";
import { generateFromPrompt } from "./generateStory";

export async function GenerateQuestion(fullStory: { title: string, storyBody: string }) {

    const prompt = getPrompt("generateQuestions", { story: fullStory.storyBody, numQuestions: 5 });

    const questions = await generateFromPrompt(prompt);
}