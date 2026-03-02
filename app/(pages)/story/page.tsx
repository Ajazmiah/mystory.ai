import StoryCard from "@/app/components/StoryCard/StoryCard";
import { generateFromPrompt } from "@/app/lib/serverActions/generateStory";
import { saveStories } from "@/app/lib/serverActions/saveStories";
import { Story as StoryType } from "@/app/types/types";
import { getPrompt } from "@/app/utils/prompts";
import { console } from "inspector";
import { supabase } from "@/app/lib/supabase";

type StoryPageProps = {
  searchParams: {
    genre: string;
    age: string;
    numCharacters: string;
    mainCharacterName: string;
    numPages: number;
  };
};

export default async function Story({ searchParams }: StoryPageProps) {
  const resolved = await searchParams;

  const genre = resolved.genre ?? "";
  const age = Number(resolved.age);
  const numCharacters = Number(resolved.numCharacters);
  const mainCharacterName = resolved.mainCharacterName ?? "";
  const numPages = Number(resolved.numPages);

  const prompt = getPrompt("generateStory", {
    age: age,
    genre: genre,
    numCharacters: numCharacters,
    mainCharacterName: mainCharacterName,
    numPages: numPages,
  });

  type genStoryType = {
    id: number;
    title: string;
    body: string;
  };

  const genStory = await generateFromPrompt(prompt);

  if (typeof genStory === "string") {
    // handle error case
    throw new Error(genStory);
  }

  const story = {
    id: (genStory as StoryType).id,
    title: (genStory as StoryType).title,
    body: (genStory as StoryType).body,
  };

  await saveStories({ story });

  await supabase.from("stories").insert([
    {
      title: (genStory as StoryType).title,
      body: (genStory as StoryType).body,
    },
  ]);

  return <StoryCard story={story} />;
}
