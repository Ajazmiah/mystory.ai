import Page from "../Page/Page";
import StoryPage from "./StoryPage";
import { Story } from "@/app/types/types";

interface StoryCardProps {
  story: Story;
}

export default function StoryCard({ story }: StoryCardProps) {
  if (!story) return null;

  return (
    <Page title={story.title}>
      <StoryPage story={story} />
    </Page>
  );
}
