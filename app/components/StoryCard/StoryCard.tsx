import Page from "../Page/Page";
import StoryPage from "./StoryPage";

interface StoryCardProps {
  story: {
    title: string;
    body: string;
  };
}

export default function StoryCard({ story }: StoryCardProps) {
  if (!story) return null;

  return (
    <Page title={story.title}>
      <StoryPage storyBody={story.body} title={story.title} />
    </Page>
  );
}
