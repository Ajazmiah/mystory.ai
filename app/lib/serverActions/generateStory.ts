import { questionsData, StoryData } from './../../utils/schema';
import { callOpenAi } from "@/app/utils/openAIApiCall";
import { Story, Questions } from "@/app/types/types";


export async function generateFromPrompt(prompt: string): Promise< StoryData | string | questionsData> {
  try {

    const response = await callOpenAi(prompt);
    console.log('response from openai:', response);
    // ✅ Extract text
    const raw = response.output_text;
    // Parse JSON safely
    const outputRes = JSON.parse(raw);

    const output = {
      id: response.output[0].id,
      ...outputRes,

    }
    return output;
  } catch (error) {
    console.error("Story generation error:", error);
    return String(error) + " something went wrong";
  }
}
