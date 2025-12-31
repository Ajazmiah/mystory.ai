import StoryCard from "@/app/components/StoryCard/StoryCard";
import { generateFromPrompt } from "@/app/lib/serverActions/generateStory";
import { getPrompt } from "@/app/utils/prompts";
import { console } from "inspector";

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

  const prompt = getPrompt("generateStory", {
    age: age,
    genre: genre,
    numCharacters: numCharacters,
    mainCharacterName: mainCharacterName,
    numPages: numPages,
  });

  const genStory = await generateFromPrompt(prompt);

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
