import { mock } from "node:test";
import React from "react";
import Pagination from "../UI/Pagination/Pagination";
import { Story } from "@/app/types/types";

interface storyBodyProps {
  story: Story
};

function StoryPage({story}: storyBodyProps) {
  const chunks = [];
  const size = 1600;

  const {body, title, id} = story

  for (let i = 0; i < body.length; i += size) {
    chunks.push(body.slice(i, i + size));
  }

  return (
    <div>
      <Pagination storyChunks={chunks} story={story} />
    </div>
  );
}

export default StoryPage;
