"use server";
import { checkStoryIdea, generateStory } from "./generateStory";
import type { SafetyCheck } from "@/app/utils/schema";
import { supabase } from "@/app/lib/supabase";
import { redirect } from "next/navigation";
import { isFlagged } from "@/app/lib/moderation";
import {
  MAX_DESCRIPTION_LENGTH,
  MIN_DESCRIPTION_LENGTH,
  MAX_PAGES,
  maxCharactersForPages,
} from "@/app/utils/storyLimits";

const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(Number.isFinite(n) ? n : min, min), max);

/** What the form gets back when no story is made. `null` = no message. */
export type CreateStoryState = { message: string | null };

export async function createStory(
  _prevState: CreateStoryState,
  formData: FormData
): Promise<CreateStoryState> {
  const age = Number(formData.get("age"));
  const mainCharacterName = String(formData.get("mainCharacterName") || "");
  const description = String(formData.get("description") || "")
    .trim()
    .slice(0, MAX_DESCRIPTION_LENGTH);

  // The story idea is required. The browser checks this too, but anyone can skip that.
  if (description.length < MIN_DESCRIPTION_LENGTH) {
    return { message: "Tell us your story idea first. A sentence or two is plenty!" };
  }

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

  // Check everything the reader typed before spending a story-writing call.
  let flagged: boolean;
  try {
    flagged = await isFlagged([mainCharacterName, ...characterNames, description]);
  } catch (err) {
    // Fail closed: if we can't check the text, don't write the story.
    console.error("Moderation check failed:", err);
    return { message: "We couldn't check your story idea. Please try again." };
  }
  if (flagged) {
    return { message: "That story idea isn't right for HootNook. Try a different one!" };
  }

  // Moderation catches harmful content; this catches "fine for adults, not for kids".
  let check: SafetyCheck;
  try {
    check = await checkStoryIdea(description);
  } catch (err) {
    // Fail closed, same as moderation: no check, no story.
    console.error("Kid-safety check failed:", err);
    return { message: "We couldn't check your story idea. Please try again." };
  }
  if (!check.isAppropriate) {
    console.info("Story idea blocked:", check.reason);
    return { message: "That story idea isn't right for HootNook. Try a different one!" };
  }

  const story = await generateStory({
    age,
    numCharacters,
    mainCharacterName,
    characterNames,
    description,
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
