# MyStory.ai

MyStory.ai is a kid-friendly AI storytelling app. Kids (or their parents) pick
a few options — reading age, story length, genre, number of characters, and
an optional main character name — and the app generates a short, original
bedtime story tailored to those choices. Every story is then paired with an
auto-generated multiple-choice reading comprehension quiz, so kids can read
and then test what they remember.

## How it works

1. **Create a story** (`/generate`) — fill out a form with the reader's age,
   number of pages, number of characters, genre, and an optional character
   name. Submitting calls a server action that builds a prompt (see
   `app/utils/prompts.ts`) and sends it to OpenAI to generate a title and
   story body, which is then saved to Supabase.
2. **Read stories** (`/stories`) — browse all previously generated stories.
3. **View a story** (`/story/[id]`) — read the full story fetched from
   Supabase.
4. **Take a quiz** (`/story/quiz/[storyid]`) — the app generates 5 multiple
   choice questions from the story text via OpenAI, saves them alongside the
   story in Supabase, and presents them as a quiz. Answers are graded
   server-side (`checkAnswers`), returning a score and a breakdown of which
   answers were correct.

## Stack

- **Framework:** Next.js (App Router) + React 19, TypeScript
- **AI:** OpenAI API — generates story text and comprehension questions from
  prompt templates
- **Database:** Supabase — stores stories, their generated questions, and
  correct answers
- **Styling:** Tailwind CSS 4

## Project structure

```
app/
├── page.tsx                          Landing page
├── (pages)/
│   ├── generate/page.tsx            Story creation form
│   ├── stories/page.tsx             List of all generated stories
│   └── story/
│       ├── [id]/page.tsx            Read a single story
│       └── quiz/[storyid]/page.tsx  Reading comprehension quiz
├── api/
│   ├── questions/route.tsx
│   └── getCorrectAnswers.ts/route.ts
├── components/                       StoryForm, StoryCard, QuizBlock, etc.
├── lib/
│   ├── openai.ts                     OpenAI client
│   ├── supabase.ts                   Supabase client
│   └── serverActions/                createStory, generateStory,
│                                      generateQuestions, checkAnsers, saveStories
└── utils/prompts.ts                  Prompt templates for story + quiz generation
```

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You'll need a `.env.local` with your Supabase and OpenAI credentials configured.
