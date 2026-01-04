"use server";
import { callOpenAi } from "@/app/utils/openAIApiCall";
import { Story, Questions } from "@/app/types/types";


export async function generateFromPrompt(prompt: string): Promise<Story | string | Questions> {
  try {

    const response = await callOpenAi(prompt);
    // ✅ Extract text
    const raw = response.output_text;
    // Parse JSON safely
    const output = JSON.parse(raw);

    return output;
  } catch (error) {
    console.error("Story generation error:", error);
    return String(error) + " something went wrong";
  }
}
