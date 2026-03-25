"use server";

import { generateFromPrompt } from "./generateStory";
import { saveStories } from "./saveStories";
import { getPrompt } from "@/app/utils/prompts";
import { supabase } from "@/app/lib/supabase";
import { redirect } from "next/navigation";
import { Story as StoryType } from "@/app/types/types";

export async function createStory(formData: FormData) {
  const genre = String(formData.get("genre"));
  const age = Number(formData.get("age"));
  const numCharacters = Number(formData.get("numCharacters"));
  const mainCharacterName = String(formData.get("mainCharacterName") || "");
  const numPages = Number(formData.get("numPages"));

  const prompt = getPrompt("generateStory", {
    age,
    genre,
    numCharacters,
    mainCharacterName,
    numPages,
  });

  const genStory: unknown = await generateFromPrompt(prompt);

  if (typeof genStory === "string") {
    throw new Error(genStory);
  }

  const { data } = await supabase
    .from("stories")
    .insert({
        title: (genStory as StoryType).title,
        body: (genStory as StoryType).body,
    })
    .select()
    .single();

  redirect(`/story/${data.id}`);
}