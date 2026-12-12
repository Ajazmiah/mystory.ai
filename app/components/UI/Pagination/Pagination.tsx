"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Story } from "@/app/types/types";

interface PaginationProps {
  story: Story;
  storyChunks: string[];
}

function Pagination({ story, storyChunks }: PaginationProps) {
  const [inView, setInview] = React.useState(0);
  const router = useRouter();

  const total = storyChunks.length;
  const isFirstPage = inView <= 0;
  const isLastPage = inView >= total - 1;

  return (
    <div className="space-y-6">
      <article className="flex h-[640px] flex-col rounded-[28px] border-2 border-ink bg-paper p-6 shadow-sticker-lg sm:p-10">
        <div
          className="mb-6 flex shrink-0 gap-1.5"
          role="progressbar"
          aria-label="Story progress"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={inView + 1}
          aria-valuetext={`Page ${inView + 1} of ${total}`}
        >
          {storyChunks.map((_, i) => (
            <span
              key={i}
              className={`h-2 flex-1 rounded-full border-2 border-ink transition-colors ${
                i <= inView ? "bg-bubble" : "bg-paper"
              }`}
            />
          ))}
        </div>

        <div className="custom-scrollbar flex-1 overflow-y-auto pr-2 text-lg leading-[1.8] whitespace-pre-line sm:text-xl">
          {storyChunks[inView]}
        </div>

        {isLastPage && (
          <div className="mt-6 flex shrink-0 flex-col items-center gap-3 border-t-2 border-dashed border-cloud pt-6 sm:flex-row sm:justify-between">
            <p className="font-display text-lg font-bold">The end! Ready for a quiz?</p>
            <button
              type="button"
              onClick={() => router.push("/story/quiz/" + story.id)}
              className="sticker rounded-2xl bg-leaf px-6 py-3 font-display text-lg font-bold"
            >
              Start the quiz
            </button>
          </div>
        )}
      </article>

      <nav className="flex items-center justify-between" aria-label="Story pages">
        <button
          type="button"
          onClick={() => setInview((p) => p - 1)}
          disabled={isFirstPage}
          className="sticker rounded-2xl bg-paper px-5 py-2.5 font-bold"
        >
          ← Back
        </button>
        <span className="font-display font-bold tabular-nums">
          Page {inView + 1} of {total}
        </span>
        <button
          type="button"
          onClick={() => setInview((p) => p + 1)}
          disabled={isLastPage}
          className="sticker rounded-2xl bg-bubble px-5 py-2.5 font-bold"
        >
          Next page
        </button>
      </nav>
    </div>
  );
}

export default Pagination;
