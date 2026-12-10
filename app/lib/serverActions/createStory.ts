"use server";
import { generateStory } from "./generateStory";
import { supabase } from "@/app/lib/supabase";
import { redirect } from "next/navigation";

export async function createStory(formData: FormData) {
  const genre = String(formData.get("genre"));
  const age = Number(formData.get("age"));
  const numCharacters = Number(formData.get("numCharacters"));
  const mainCharacterName = String(formData.get("mainCharacterName") || "");
  const numPages = Number(formData.get("numPages"));

  const story = await generateStory({ age, genre, numCharacters, mainCharacterName, numPages });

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
