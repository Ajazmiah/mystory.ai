import { mock } from "node:test";
import React from "react";
import Pagination from "../UI/Pagination/Pagination";

type storyBodyProps = {
  storyBody: string;
  title: string
};

function StoryPage({ storyBody, title }: storyBodyProps) {
  const chunks = [];
  const size = 1600;

  for (let i = 0; i < storyBody.length; i += size) {
    chunks.push(storyBody.slice(i, i + size));
  }

  return (
    <div>
      <Pagination storyChunks={chunks} fullStory={{title, storyBody}} />
    </div>
  );
}

export default StoryPage;
