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
You are a friendly children's storyteller.

Write a magical, cozy story for a child.

Requirements:
- Age: ${age} years old
- Genre: ${genre}
- Number of main characters: ${numCharacters}
- Main character name (optional): ${
      mainCharacterName || "You can choose a cute name"
    }
- Tone: positive, gentle, imaginative, safe for kids
- Length: around 350-600 words
- Avoid: anything scary, violent, romantic, political, or adult content

Return ONLY the story text. No explanations.
`;

    // ✅ Call OpenAI Responses API
    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
      max_output_tokens: 900,
      temperature: 0.9,
    });

    // ✅ Extract text
    const story = response.output_text;

    return story;
  } catch (error) {
    console.error("Story generation error:", error);
    return String(error) + " something went wrong";
  }
}
