"use client";

import { useState } from "react";

export default function StoryForm() {
  const [genre, setGenre] = useState("Adventure");
  const [numCharacters, setNumCharacters] = useState(2);
  const [age, setAge] = useState(7);
  const [mainCharacterName, setMainCharacterName] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  async function generateStory() {
    try {
      const res = await fetch("/api/create-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          genre,
          age,
          numCharacters,
          mainCharacterName,
        }),
      });

      if (!res.ok) throw new Error("Failed to generate story");

      const story = await res.json();
      console.log(story);
    } catch (err) {}
  }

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
          <form
            className="space-y-4 sm:space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              // You’ll call your /api/generate-story here later
              generateStory();
            }}
          >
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
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-24 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 bg-white"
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
                  value={pageNumber}
                  onChange={(e) => setPageNumber(Number(e.target.value))}
                  className="w-24 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 bg-white"
                />
                <span className="text-xs text-slate-500">
                  We&apos;ll keep the story easy and fun to read 💫
                </span>
              </div>
            </div>

            {/* Number of characters */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1">
                Number of main characters
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={numCharacters}
                  onChange={(e) => setNumCharacters(Number(e.target.value))}
                  className="flex-1 accent-purple-500"
                />
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-bold text-sm">
                  {numCharacters}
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
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm pr-8 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400"
                >
                  <option>Adventure</option>
                  <option>Fantasy</option>
                  <option>Animals</option>
                  <option>Space</option>
                  <option>Friendship</option>
                  <option>Mystery</option>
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
                Main character name{" "}
                <span className="text-slate-400">(optional)</span>
              </label>
              <input
                type="text"
                value={mainCharacterName}
                onChange={(e) => setMainCharacterName(e.target.value)}
                placeholder="e.g. Maya, Leo, Princess Zara…"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 placeholder:text-slate-300"
              />
              <p className="mt-1 text-xs text-slate-500">
                Leave this empty and we&apos;ll pick a cute name for you 💖
              </p>
            </div>

            {/* Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 text-sm sm:text-base shadow-lg shadow-purple-300/40 hover:shadow-purple-400/50 hover:from-purple-600 hover:to-pink-600 transition-all active:scale-[0.98]"
              >
                <span>Generate</span>
                <span className="text-lg">✨</span>
              </button>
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
