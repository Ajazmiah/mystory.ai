import { mock } from "node:test";
import React from "react";
import Pagination from "../UI/Pagination/Pagination";

type storyBodyProps = {
  storyBody: string;
};

function StoryPage({ storyBody }: storyBodyProps) {
  const chunks = [];
  const size = 1600;

  for (let i = 0; i < storyBody.length; i += size) {
    chunks.push(storyBody.slice(i, i + size));
  }

  console.log("MOCK", chunks);
  return (
    <div>
      <Pagination storyChunks={chunks} />
    </div>
  );
}

export default StoryPage;
