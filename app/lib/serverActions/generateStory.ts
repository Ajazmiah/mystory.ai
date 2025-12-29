"use server";
import { callOpenAi } from "@/app/utils/openAIApiCall";
import { openai } from "../openai";
import { Story } from "@/app/types/types";

type GenerateStoryOptions = {
  genre: string;
  age: number;
  numCharacters: number;
  mainCharacterName: string;
  numPages: number;
};

export async function GenerateStory({
  genre,
  age,
  numCharacters,
  mainCharacterName,
  numPages,
}: GenerateStoryOptions): Promise<Story | string> {
  try {
    const prompt = `
You are a book writer who writes novels. I need you to write a short book for children. The requirements are outlined below. Follow them as it is. 

Requirements:
- Age: The book should be for a ${age} year old reading level
- Title: Have a title for the book
- Genre: the story line should be about ${genre}
- Number of main characters: ${numCharacters}
- Main character name: ${mainCharacterName || "You can choose a cute name"}
- Tone: positive, gentle, imaginative, safe for kids
- Length: The book shold be ${numPages} pages long. 1 page should have 1700 characters
- Produce at least ${1700 * numPages} characters of output.
- Avoid:  violent, romantic, political, or adult content
- Make sure to have good paragraph seperation and book like style 

Return ONLY valid JSON in this format:

{
  "title": "Your story title",
  "body": "Full story text here..."
}


`;

    const response = await callOpenAi(prompt);

    // ✅ Extract text
    const raw = response.output_text;

    // Parse JSON safely
    const story = JSON.parse(raw);


    return story;
  } catch (error) {
    console.error("Story generation error:", error);
    return String(error) + " something went wrong";
  }
}
