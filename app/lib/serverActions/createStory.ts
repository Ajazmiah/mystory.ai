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

  const { data } = await supabase
    .from("stories")
    .insert({ title: story.title, body: story.body })
    .select()
    .single();

  redirect(`/story/${data.id}`);
}
