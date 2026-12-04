"use server";
import { StoryData } from './../../utils/schema';
import { generateFromPrompt } from "./generateStory";
import { getPrompt } from "@/app/utils/prompts";
import { supabase } from "@/app/lib/supabase";
import { redirect } from "next/navigation";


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

  const genStory = await generateFromPrompt(prompt);

  if (typeof genStory === "string") {
    throw new Error(genStory);
  }


  const story = genStory as StoryData

  const { data } = await supabase
    .from("stories")
    .insert({
      title: story.title,
      body: story.body,
    })
    .select()
    .single();

  redirect(`/story/${data.id}`);
}