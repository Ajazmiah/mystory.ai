'use client'
import React from 'react';
import { Question } from '@/app/types/types';

function QuizBlock({ questions }: { questions: Question[] }) {




  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  }

  return (
    <ul className='text-black'>
      {questions.map((q: Question, index: number) => (
        <li key={index} className="mb-4">
          <p className="font-medium">{q.question}</p>
          <ul className="list-disc ml-6 mt-2">
            {q.options.map((option: string, optIndex: number) => (
              <li key={optIndex} className='list-none mt-1'> 
                <input
                  type="radio"
                  name={`question-${index}`} // ensures one selection per question
                  value={option}
                  checked={false} // Placeholder, should be managed via state
                    onChange={onChange}
                  className="accent-blue-500"
                />
                <span className='ml-2'> {option}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export default QuizBlock;
