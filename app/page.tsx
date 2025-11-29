import StoryCard from "./components/StoryCard/StoryCard";

export default function Home() {
  const mockStory = `
  The Adventure of Lila and the Star Balloon
  
  Lila was a cheerful little girl who loved collecting colorful balloons. One afternoon, she found a shiny silver balloon floating gently near her window. Attached to the string was a tiny glowing star!
  
  When Lila touched it, the star blinked happily and whispered, “I need your help! I fell from the Sky Garden, and I can’t find my way back.”
  
  Excited and a little nervous, Lila held the balloon tight and said, “Don’t worry. I’ll get you home.”
  
  Suddenly, a warm wind lifted her off the ground!
  Up, up, up she floated—past rooftops, clouds, and even a friendly flock of glowing birds. With the little star guiding her, Lila reached a giant golden gate covered in sparkling vines.
  
  “This is it,” the star said softly. “The Sky Garden.”
  
  Inside, everything glowed—flowers shined like lanterns, butterflies left trails of glitter, and the moon was big enough to touch.
  
  But the Sky Garden was dim. “Our light grows weak when a star goes missing,” explained a moonbeam fairy.
  
  Lila gently placed the little star back into a glowing star bush. Instantly, the Sky Garden brightened. The flowers beamed, the butterflies sparkled, and the whole sky shimmered beautifully again.
  
  The fairy smiled. “Thank you, brave Lila. You’ve saved our home.”
  
  Before Lila could reply, the balloon softly drifted her back down to her bedroom. She woke up in bed, holding a small silver star charm.
  
  She smiled. Maybe it was all a dream… or maybe magic had really visited her room that night...
  `;
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100">
  

      <main className="max-w-6xl mx-auto px-4 pt-20 pb-24">

        {/* Hero Section */}
        <section className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
            Magical stories,  
            <span className="text-purple-600"> created just for kids.</span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-700">
            MyStory<span className="text-purple-500 font-semibold">.ai</span> lets children
            build their own bedtime adventures using fun choices — genre, characters,
            and reading level — all turned into a cozy story by our AI story genie. ✨
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href="/generate"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-2xl shadow-lg shadow-purple-300/40 hover:from-purple-600 hover:to-pink-600 transition-all active:scale-[0.97]"
            >
              Start Creating a Story ✨
            </a>
          </div>
        </section>

        {/* Features Section */}
        <section className="mt-20 grid gap-6 sm:grid-cols-3">
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 border border-white/70 shadow-md">
            <div className="text-3xl mb-3">🧸</div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">
              Safe for all ages
            </h3>
            <p className="text-sm text-slate-600">
              Every story is generated with gentle, age-appropriate themes kids love.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 border border-white/70 shadow-md">
            <div className="text-3xl mb-3">📚</div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">
              Endless stories
            </h3>
            <p className="text-sm text-slate-600">
              Create unlimited unique adventures — no two stories are the same.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 border border-white/70 shadow-md">
            <div className="text-3xl mb-3">🌈</div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">
              Fun & easy choices
            </h3>
            <p className="text-sm text-slate-600">
              Kids pick the genre, characters, and style — our AI does the rest.
            </p>
          </div>
        </section>
      </main>
    </div>
  )

}