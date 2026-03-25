"use client";
import { createStory } from "@/app/lib/serverActions/createStory";
import { useState } from "react";
import { useFormStatus } from "react-dom";
export default function StoryForm() {
  const storyTopics = [
    "Adventure",
    "Friendship",
    "Kindness",
    "Bravery",
    "Animals",
    "Magic",
    "Fantasy",
    "Mystery",
    "Exploration",
    "Journey",
    "Discovery",
    "Dinosaurs",
    "Dragons",
    "Unicorns",
    "Ocean",
    "Forest",
    "Dreams",
    "Wishes",
    "Family",
    "School",
    "Imagination",
    "Creativity",
  ];

  const [range, setRange] = useState(1);



  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100 flex items-center justify-center px-4">
      <div className="w-full max-w-xl">
        {/* Card */}
        <div className="bg-white/80 backdrop-blur shadow-xl rounded-3xl p-6 sm:p-8 border border-white/60">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-semibold mb-3">
              <span>✨ Kid-Friendly</span>
              <span>•</span>
              <span>AI Story Maker</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              MyStory<span className="text-purple-500">.ai</span>
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Fill in the magic form below and let the{" "}
              <span className="font-semibold text-purple-500">story genie</span>{" "}
              do the rest 🌈
            </p>
          </div>

          {/* Form */}
          <form className="space-y-4 sm:space-y-5" action={createStory}>
            {/* Age */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1">
                Reader&apos;s age
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={3}
                  max={12}
                  defaultValue={3}
                  name="age"
                  className="w-24 text-black rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 bg-white"
                />
                <span className="text-xs text-slate-500">
                  We&apos;ll keep the story easy and fun to read 💫
                </span>
              </div>
            </div>
            {/* Number of Page */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1">
                Number of Pages
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  max={10}
                  defaultValue={1}
                  name="numPages"
                  className="w-24 rounded-xl text-black border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 bg-white"
                />
                <span className="text-xs text-slate-500">
                  We&apos;ll keep the story easy and fun to read 💫
                </span>
              </div>
            </div>

            {/* Number of characters */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1">
                Number of characters
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={1}
                  max={5}
                  name="numCharacters"
                  value={range}
                  onChange={(e) => setRange(+e.target.value)}
                  className="flex-1 accent-purple-500"
                />
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-bold text-sm">
                  {range}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Choose how many heroes will star in this adventure 🌟
              </p>
            </div>

            {/* Genre */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1">
                Story genre
              </label>
              <div className="relative">
                <select
                  defaultValue={"Animals"}
                  name="genre"
                  className="w-full text-black rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm pr-8 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400"
                >
                  {storyTopics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400 text-xs">
                  ▼
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                All genres are pre-selected to be safe and kid-friendly ✅
              </p>
            </div>

            {/* Main character name */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1">
                Main character name{}
                <span className="text-slate-400">(optional)</span>
              </label>
              <input
                type="text"
                defaultValue={"Maya"}
                name="mainCharacterName"
                placeholder="e.g. Maya, Leo, Princess Zara…"
                className="w-full text-black rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 placeholder:text-slate-300"
              />
              <p className="mt-1 text-xs text-slate-500">
                Leave this empty and we&apos;ll pick a cute name for you 💖
              </p>
            </div>

            {/* Button */}
            <div className="pt-2">
              <SubmitButton/>
              <p className="mt-2 text-[11px] text-center text-slate-400">
                Stories are created live with AI and kept friendly, cozy, and
                safe for kids.
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}


function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      type="submit"
      className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 text-sm sm:text-base shadow-lg shadow-purple-300/40"
    >
      {pending ? "Loading..." : "Generate"}
      <span className="text-lg">✨</span>
    </button>
  );
}