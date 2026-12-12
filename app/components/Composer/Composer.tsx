"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import StoryForm from "../StoryForm/StoryForm";

type Mode = "learn" | "story";

const modes: { id: Mode; label: string; blurb: string }[] = [
  { id: "learn", label: "Learn something", blurb: "Ask any question" },
  { id: "story", label: "Make a story", blurb: "AI writes it for you" },
];

const headings: Record<Mode, string> = {
  learn: "What do you want to know today?",
  story: "Let's make a story together.",
};

export default function Composer() {
  const [mode, setMode] = useState<Mode>("learn");

  return (
    <section aria-labelledby="composer-heading" className="w-full">
      <h1
        id="composer-heading"
        className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl"
      >
        {headings[mode]}
      </h1>

      <div
        role="tablist"
        aria-label="Choose a mode"
        className="mt-8 inline-flex gap-2 rounded-[22px] border-2 border-ink bg-paper p-1.5"
      >
        {modes.map((m) => {
          const selected = mode === m.id;
          const tone = m.id === "learn" ? "bg-sun" : "bg-bubble";
          return (
            <button
              key={m.id}
              role="tab"
              id={`tab-${m.id}`}
              aria-selected={selected}
              aria-controls={`panel-${m.id}`}
              onClick={() => setMode(m.id)}
              className={`rounded-2xl px-4 py-2.5 text-left transition-colors sm:px-5 ${
                selected
                  ? `${tone} shadow-sticker-sm outline-2 outline-ink`
                  : "hover:bg-sky"
              }`}
            >
              <span className="block font-display text-base font-bold sm:text-lg">
                {m.label}
              </span>
              <span className="block text-xs text-ink-soft sm:text-sm">
                {m.blurb}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${mode}`}
        aria-labelledby={`tab-${mode}`}
        className="mt-5 rounded-[28px] border-2 border-ink bg-paper p-5 shadow-sticker-lg sm:p-8"
      >
        {mode === "learn" ? <AskPanel /> : <StoryForm />}
      </div>
    </section>
  );
}

const suggestions = [
  "Why do earthquakes happen?",
  "What was the Cold War?",
  "How do bees make honey?",
  "Why is the sky blue?",
  "Who built the pyramids?",
  "How does the internet work?",
];

const lengths = [
  { id: "short", label: "Quick", words: 100 },
  { id: "long", label: "Deeper", words: 300 },
] as const;

function AskPanel() {
  const [question, setQuestion] = useState("");
  const [length, setLength] = useState<(typeof lengths)[number]["id"]>("short");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();

  const pick = (q: string) => {
    setQuestion(q);
    inputRef.current?.focus();
  };

  // UI only for now: answer generation is not wired up yet.
  // Submitting opens the answer page preview so the flow can be reviewed.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    const params = new URLSearchParams({ q: question.trim(), length });
    router.push(`/learn?${params}`);
  };

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="question" className="sr-only">
        Your question
      </label>
      <textarea
        id="question"
        ref={inputRef}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            e.currentTarget.form?.requestSubmit();
          }
        }}
        rows={2}
        maxLength={200}
        placeholder="Why do volcanoes erupt?"
        className="w-full resize-none bg-transparent font-display text-3xl font-bold leading-tight placeholder:text-cloud focus:outline-none sm:text-5xl"
      />

      <div className="mt-6 flex flex-col gap-4 border-t-2 border-dashed border-cloud pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="radiogroup"
          aria-label="Answer length"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="mr-1 text-sm font-bold">Answer size</span>
          {lengths.map((l) => (
            <button
              key={l.id}
              type="button"
              role="radio"
              aria-checked={length === l.id}
              onClick={() => setLength(l.id)}
              className={`rounded-full border-2 border-ink px-3.5 py-1.5 text-sm font-bold transition-colors ${
                length === l.id ? "bg-ink text-paper" : "bg-paper hover:bg-sky"
              }`}
            >
              {l.label}{" "}
              <span
                className={
                  length === l.id ? "text-paper/70" : "text-ink-soft"
                }
              >
                ~{l.words} words
              </span>
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={!question.trim()}
          className="sticker inline-flex items-center justify-center gap-2 rounded-2xl bg-sun px-7 py-3 font-display text-lg font-bold"
        >
          Ask
          <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden>
            <path
              d="M3 10h12m-5-5 5 5-5 5"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="mt-6">
        <p className="mb-2.5 text-sm font-bold text-ink-soft">
          Need an idea? Try one of these:
        </p>
        <ul className="flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => pick(s)}
                className="rounded-full border-2 border-cloud bg-sky px-3.5 py-1.5 text-sm font-bold transition-colors hover:border-ink hover:bg-sun-soft"
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </form>
  );
}
