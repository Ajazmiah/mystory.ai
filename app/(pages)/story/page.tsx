import StoryCard from "@/app/components/StoryCard/StoryCard";
import { GenerateStory } from "@/app/lib/serverActions/generateStory";
import { console } from "inspector";
import { Story } from "@/app/types/types";

type StoryPageProps = {
  searchParams: {
    genre: string;
    age: string;
    numCharacters: string;
    mainCharacterName: string;
    numPages: number;
  };
};

type storyType = {
  title: string;
  body: string;
};

export default async function Story({ searchParams }: StoryPageProps) {
  const resolved = await searchParams;

  const genre = resolved.genre ?? "";
  const age = Number(resolved.age);
  const numCharacters = Number(resolved.numCharacters);
  const mainCharacterName = resolved.mainCharacterName ?? "";
  const numPages = Number(resolved.numPages);

  const genStory = await GenerateStory({
    genre: genre,
    age: Number(age),
    numCharacters: Number(numCharacters),
    mainCharacterName,
    numPages,
  });

  if (typeof genStory === "string") {
    // handle error case
    throw new Error(genStory);
  }

  const story = {
    title: genStory.title,
    body: genStory.body,
  };

  console.log("SEARCH PARAMS:", story.title);
  return <StoryCard story={story} />;
}
