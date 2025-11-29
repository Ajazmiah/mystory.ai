import { openai } from "@/app/lib/openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { genre, age, numCharacters, mainCharacterName } = body;

    if (!genre || !age || !numCharacters) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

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

    // ✅ Call OpenAI Responses API (new style)
    const response = await openai.responses.create({
      model: "gpt-4.1-mini", // or "gpt-4o-mini" if your account has it for Responses
      input: prompt,
      max_output_tokens: 900,
      temperature: 0.9,
    });

    // ✅ New way to get the text
    const story = response.output_text;

    return NextResponse.json({ story });
  } catch (error) {
    console.error("Story generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate story." },
      { status: 500 }
    );
  }
}
