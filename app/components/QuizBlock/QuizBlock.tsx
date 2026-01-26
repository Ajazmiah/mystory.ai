"use client";
import { checkAnswers } from "@/app/lib/serverActions/checkAnsers";
import React, { useState } from "react";
import { AnswersYouChoose } from "@/app/types/types";

interface QuizBlockProps {
  [storyId: string]: {
    id: string;
    question: string;
    options: string[];
    correct_answer: string;
  }[];
}

function QuizBlock({
  questions,
  storyId,
}: {
  questions: QuizBlockProps;
  storyId: string;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const [results, setResults] = useState<{
    score: number;
    answersYouChose: AnswersYouChoose[];
  } | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAnswers((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    const res = await checkAnswers(answers, storyId);
    setResults(res);
    console.log("Score:", res.score);
    console.log("Answers You Chose:", res.answersYouChose);
  };

  if (results) {
    return (
      <div className="mt-8 max-w-3xl mx-auto rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-sm">
        {/* Score Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-emerald-700">
            Your Score
          </h2>
          <span className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white">
            {results.score}
          </span>
        </div>

        {/* Answers */}
        <ul className="space-y-4">
          {results.answersYouChose.map((answer, i) => (
            <li
              key={answer.id}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              {/* Question ID */}
              <p className="mb-2 text-sm font-medium text-gray-500">
                Question: {answer.question}
              </p>

              {/* Your Answer */}
              <div className="flex items-center justify-between">
                <p className="text-gray-700">
                  Your answer:
                  <span
                    className={`ml-2 font-medium ${
                      answer.isCorrect ? "text-emerald-600" : "text-red-500"
                    }`}
                  >
                    {answer.yourAnswer || "No answer"}
                  </span>
                </p>

                {/* Status Badge */}
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    answer.isCorrect
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {answer.isCorrect ? "Correct" : "Incorrect"}
                </span>
              </div>

              {/* Correct Answer */}
              {!answer.isCorrect && (
                <p className="mt-2 text-sm text-gray-600">
                  Correct answer:
                  <span className="ml-1 font-medium text-emerald-600">
                    {answer.corrrectAnswer}
                  </span>
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <ul className="text-black">
      {Object.entries(questions).map(([storyId, storyQuestions]) => (
        <li key={storyId} className="mb-8">
          {/* Optional story header */}
          <h2 className="text-lg font-bold mb-4">Story {storyId}</h2>

          <ul className="space-y-6">
            {storyQuestions.map((q, index) => (
              <li key={q.id}>
                <p className="font-medium mb-2">
                  {index + 1}. {q.question}
                </p>

                <div className="flex flex-col space-y-2">
                  {q.options.map((option, optIndex) => (
                    <label key={optIndex} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={q.id} // one answer per question
                        value={option}
                        checked={answers[q.id] === option}
                        onChange={onChange}
                        className="accent-blue-500"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </li>
      ))}

      <button
        onClick={handleSubmit}
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold"
      >
        Submit Answers
      </button>
    </ul>
  );
}

export default QuizBlock;
