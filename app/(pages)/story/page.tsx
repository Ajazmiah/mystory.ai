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
  const genre = searchParams.genre;
  const age = searchParams.age;
  const numCharacters = searchParams.numCharacters;
  const mainCharacterName = searchParams.mainCharacterName;
  const numPages = searchParams.numPages;

  const story = await GenerateStory({
    genre: genre,
    age: Number(age),
    numCharacters: Number(numCharacters),
    mainCharacterName,
    numPages,
  });
  return <StoryCard story={story} />;
}
