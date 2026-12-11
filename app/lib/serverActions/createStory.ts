"use server";
import { generateStory } from "./generateStory";
import { supabase } from "@/app/lib/supabase";
import { redirect } from "next/navigation";
import {
  MAX_DESCRIPTION_LENGTH,
  MAX_PAGES,
  maxCharactersForPages,
} from "@/app/utils/storyLimits";

const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(Number.isFinite(n) ? n : min, min), max);

export async function createStory(formData: FormData) {
  const genre = String(formData.get("genre"));
  const age = Number(formData.get("age"));
  const mainCharacterName = String(formData.get("mainCharacterName") || "");
  const description =
    String(formData.get("description") || "")
      .trim()
      .slice(0, MAX_DESCRIPTION_LENGTH) || null;
  const numPages = clamp(Number(formData.get("numPages")), 1, MAX_PAGES);
  // Max characters depends on page count: 1 page → 2, 2 pages → 3, …
  const numCharacters = clamp(
    Number(formData.get("numCharacters")),
    1,
    maxCharactersForPages(numPages)
  );
  const characterNames = formData
    .getAll("characterNames")
    .map((name) => String(name).trim())
    .slice(0, numCharacters - 1);

  const story = await generateStory({
    age,
    genre,
    numCharacters,
    mainCharacterName,
    characterNames,
    description: description ?? undefined,
    numPages,
  });

  const { data, error } = await supabase
    .from("stories")
    .insert({ title: story.title, body: story.body })
    .select("id")
    .single();

  if (error || !data) {
    console.error("Failed to save story:", error);
    throw new Error(
      `Couldn't save the story (Supabase ${error?.code ?? "no data returned"}). Check that the Supabase project is running.`
    );
  }

  redirect(`/story/${data.id}`);
}
