"use client";

import { Stepper } from "../UI/Fields/Fields";

// UI only: quiz generation for answers is not wired up yet.
export default function QuizSetup() {
  return (
    <section className="rounded-3xl border-2 border-ink bg-leaf-soft p-5">
      <h2 className="font-display text-lg font-bold">Ready for a quiz?</h2>
      <p className="mt-1 text-sm leading-relaxed text-ink-soft">
        See how much you remember. Pick up to 5 questions.
      </p>
      <div className="mt-4">
        <Stepper
          name="numQuestions"
          label="Questions"
          min={1}
          max={5}
          defaultValue={5}
          unit={(n) => (n === 1 ? "question" : "questions")}
        />
      </div>
      <button
        type="button"
        className="sticker mt-5 w-full rounded-2xl bg-leaf px-5 py-3 font-display text-lg font-bold"
      >
        Start the quiz
      </button>
    </section>
  );
}
