import { GenerateStory } from "@/app/lib/serverFunction/generateStory";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { genre, numPages, age, numCharacters, mainCharacterName } = body;

    const story = await GenerateStory({
      genre,
      age: Number(age),
      numCharacters: Number(numCharacters),
      mainCharacterName,
      numPages,
    });

    return NextResponse.json({ story });
  } catch (error) {
    console.error("Story generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate story." },
      { status: 500 }
    );
  }
}
