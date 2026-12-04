import React from "react";
import Pagination from "../UI/Pagination/Pagination";
import { Story } from "@/app/types/types";
import { splitStoryIntoPages } from "@/app/utils/storyPages";

interface storyBodyProps {
  story: Story
};

function StoryPage({story}: storyBodyProps) {
  const chunks = splitStoryIntoPages(story.body);

  return (
    <div>
      <Pagination storyChunks={chunks} story={story} />
    </div>
  );
}

export default StoryPage;
