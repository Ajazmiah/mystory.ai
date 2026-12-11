"use client";
import { checkAnswers } from "@/app/lib/serverActions/checkAnsers";
import React, { useState } from "react";
import { AnswersYouChoose } from "@/app/types/types";

interface QuizBlockProps {
  id: string;
  question: string;
  options: string[];
}

const letters = ["A", "B", "C", "D", "E", "F"];

function QuizBlock({
  questions,
  storyId,
}: {
  questions: QuizBlockProps[];
  storyId: string;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<{
    score: number;
    answersYouChose: AnswersYouChoose[];
  } | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAnswers((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await checkAnswers(answers, storyId);
      setResults(res);
    } catch {
      setError("We couldn't check your answers. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  // Start a fresh attempt: clear old answers and results to show the quiz again.
  const handleRetry = () => {
    setAnswers({});
    setResults(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (results) {
    const correct = results.answersYouChose.filter((a) => a.isCorrect).length;
    const gotAnyWrong = correct < results.answersYouChose.length;
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-5 rounded-[28px] border-2 border-ink bg-sun p-6 shadow-sticker-lg sm:p-8">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper font-display text-2xl font-extrabold tabular-nums">
            {Math.round(results.score)}%
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              You got {correct} of {results.answersYouChose.length} right
            </h2>
            <p className="mt-1 text-ink-soft">
              {gotAnyWrong
                ? "Have another go at the ones marked “Not quite”."
                : "Amazing — every answer is right!"}
            </p>
          </div>
        </div>

        <ol className="space-y-4">
          {results.answersYouChose.map((answer, i) => (
            <li
              key={answer.id}
              className={`rounded-3xl border-2 border-ink p-5 ${
                answer.isCorrect ? "bg-leaf-soft" : "bg-berry-soft"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-display text-lg font-bold">
                  {i + 1}. {answer.question}
                </p>
                <span
                  className={`shrink-0 rounded-full border-2 border-ink px-3 py-0.5 text-sm font-bold ${
                    answer.isCorrect ? "bg-leaf" : "bg-berry text-paper"
                  }`}
                >
                  {answer.isCorrect ? "Correct" : "Not quite"}
                </span>
              </div>
              <p className="mt-2">
                Your answer:{" "}
                <span className="font-bold">
                  {answer.yourAnswer || "No answer"}
                </span>
              </p>
            </li>
          ))}
        </ol>

        {gotAnyWrong && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={handleRetry}
              className="sticker rounded-2xl bg-bubble px-7 py-3 font-display text-lg font-bold"
            >
              Try again
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {questions.map((q, index) => (
        <fieldset
          key={q.id}
          className="rounded-[28px] border-2 border-ink bg-paper p-5 sm:p-7"
        >
          <legend className="sr-only">Question {index + 1}</legend>
          <p className="text-sm font-bold text-ink-soft">
            Question {index + 1} of {questions.length}
          </p>
          <p className="mt-1 font-display text-xl font-bold sm:text-2xl">
            {q.question}
          </p>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {q.options.map((option, optIndex) => (
              <label key={optIndex} className="cursor-pointer">
                <input
                  type="radio"
                  name={q.id}
                  value={option}
                  checked={answers[q.id] === option}
                  onChange={onChange}
                  className="peer sr-only"
                />
                <span className="flex h-full items-center gap-3 rounded-2xl border-2 border-cloud bg-paper p-3 transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-sun peer-checked:shadow-sticker-sm peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper font-display font-bold">
                    {letters[optIndex]}
                  </span>
                  <span className="font-bold">{option}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      {error && (
        <p
          role="alert"
          className="rounded-2xl border-2 border-ink bg-berry-soft p-4 font-bold"
        >
          {error}
        </p>
      )}

      <div className="flex flex-col items-center justify-between gap-3 pt-2 sm:flex-row">
        <p className="text-ink-soft">
          {answeredCount} of {questions.length} answered
        </p>
        <button
          type="submit"
          disabled={submitting || !allAnswered}
          className="sticker rounded-2xl bg-leaf px-7 py-3 font-display text-lg font-bold disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Checking…" : "Check my answers"}
        </button>
      </div>
    </form>
  );
}

export default QuizBlock;
