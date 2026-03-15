"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Story } from "@/app/types/types";

interface PaginationProps {
  story: Story,
  storyChunks: string[]
};

function Pagination({ story, storyChunks}: PaginationProps) {
  const [inView, setInview] = React.useState(0);


  const router = useRouter();

  function handleNext() {
    if (inView >= storyChunks.length - 1) {
      alert("Last Page");
      return;
    }
    setInview((prev) => prev + 1);
  }

  function handlePrev() {
    if (inView <= 0) {
      alert("This is the first page");
      return;
    }
    setInview((prev) => prev - 1);
  }

  const isOnLastPage = inView !== storyChunks.length-1


  return (
    <div className="mt-8 max-w-3xl mx-auto space-y-6">
      {/* Page Container */}
      <div
        className="
          rounded-3xl border border-purple-100 bg-white/90 shadow-xl 
          px-6 py-5 sm:px-8 sm:py-7 
          h-[672px]       /* ~7 inches tall */
          overflow-hidden 
          flex flex-col
        "
      >
        {/* Header */}
        <div className="mb-4 flex items-center justify-between text-xs sm:text-sm text-slate-500 shrink-0">
          <span className="uppercase tracking-[0.12em] font-semibold">
            Story Page
          </span>
          <span className="font-medium">
            Page {inView + 1} of {storyChunks.length}
          </span>
        </div>

        <div className="h-px w-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4 shrink-0" />

        {/* Scrollable Story Content */}
        <div
          className="
            text-slate-800 whitespace-pre-line leading-relaxed 
            text-base sm:text-lg font-medium 
            overflow-y-auto pr-2
            custom-scrollbar
            flex-1
          "
        >
          {storyChunks[inView]}
        </div>
        <div className="mt-8 flex justify-center">
            <button
              type="button"
              disabled={isOnLastPage}
              onClick={() => router.push("/story/quiz/"+story.id)}
              className=" disabled:cursor-not-allowed  disabled:from-gray-300 disabled:to-gray-400 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-2xl shadow-lg shadow-purple-300/40 hover:from-purple-600 hover:to-pink-600 transition-all active:scale-[0.97]"
            >
              {isOnLastPage ? 'Finish the story to generate quiz'  : 'Generate quiz ✨'}
            </button>
          </div>
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={handlePrev}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:border-purple-300 hover:text-purple-700 hover:shadow-md transition"
        >
          <span className="text-lg">←</span>
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:brightness-110 transition"
        >
          <span>Next</span>
          <span className="text-lg">→</span>
        </button>
      </div>
    </div>
  );
}

export default Pagination;
