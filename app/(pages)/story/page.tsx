import StoryCard from "@/app/components/StoryCard/StoryCard";
import { GenerateStory } from "@/app/lib/serverFunction/generateStory";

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

  console.log("SEARCH P", resolved);

  const story = await GenerateStory({
    genre: genre,
    age: Number(age),
    numCharacters: Number(numCharacters),
    mainCharacterName,
    numPages,
  });


  return <StoryCard story={story} />;
}
