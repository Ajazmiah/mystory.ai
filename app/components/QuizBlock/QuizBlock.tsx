"use client";
import React, { useState } from "react";
import { Question, QuizAnswer } from "@/app/types/types";

function QuizBlock({ questions }: { questions: Question[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAnswers((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  function handleSubmit() {
    console.log("Submitted answers:", answers);
  }

  return (
    <ul className="text-black">
      {questions.map((q: Question, index: number) => (
        <li key={index} className="mb-4">
          <p className="font-medium">{q.question}</p>
          <ul className="list-disc ml-6 mt-2">
            {q.options.map((option: string, optIndex: number) => {
              const proppertyName = `q${index+1}`;

              return (
                <li key={optIndex} className="list-none mt-1">
                  <input
                    type="radio"
                    name={proppertyName} // ensures one selection per question
                    value={option}
                    checked={answers[proppertyName] === option}
                    onChange={onChange}
                    className="accent-blue-500"
                  />
                  <span className="ml-2"> {option}</span>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
      <button
        type="button"
        onClick={() => handleSubmit()}
        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-2xl shadow-lg shadow-purple-300/40 hover:from-purple-600 hover:to-pink-600 transition-all active:scale-[0.97]"
      >
        Generate quiz ✨
      </button>
    </ul>
  );
}

export default QuizBlock;
