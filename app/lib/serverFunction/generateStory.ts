"use server"
import { openai } from "../openai";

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
}: GenerateStoryOptions): Promise<string> {
  try {
    const prompt = `
You are a great children's storyteller like Dr. Seuss, Roald Dahl, Beatrix Potter, Eric Carle, and A.A. Milne.
I want you tell create a story line that will keep the child engaged and the story should have an actual story line and a message that kids can learn.
make sure you follow the requirements below

Requirements:
- Age: The story should be for a ${age} years old reading level
- Title: Have a title for the story
- Genre: the story line should be about ${genre}
- Number of main characters: ${numCharacters}
- Main character name: ${mainCharacterName || "You can choose a cute name"
      }
- Tone: positive, gentle, imaginative, safe for kids
- Length: The story shold be ${numPages} pages long. 1 page is 1700 character at 15px font size
- Avoid:  violent, romantic, political, or adult content

Return ONLY valid JSON in this format:

{
  "title": "Your story title",
  "body": "Full story text here..."
}


`;
    console.log("PROMPT", prompt)

    // ✅ Call OpenAI Responses API
    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
      max_output_tokens: 900,
      temperature: 0.9,
    });

    console.log("RESPONSE FROM GENERATE STORY-", response)
    // ✅ Extract text
    const raw = response.output_text;

    // Parse JSON safely
    const story = JSON.parse(raw);

    return story
  } catch (error) {
    console.error("Story generation error:", error);
    return String(error) + " something went wrong";
  }
}
