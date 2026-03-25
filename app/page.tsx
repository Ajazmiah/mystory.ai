export default function Home() {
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