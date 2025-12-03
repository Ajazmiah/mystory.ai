export default function Header() {
    return (
      <header className="w-full bg-white backdrop-blur-md border-b border-white/60 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shadow-md">
              <span className="text-white text-xl font-bold">✨</span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
              MyStory<span className="text-purple-500">.ai</span>
            </h1>
          </div>
  
          {/* Navigation */}
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-700">
          <a
              href="/"
              className="hover:text-purple-600 transition-colors"
            >
              Home
            </a>
            <a
              href="/generate"
              className="hover:text-purple-600 transition-colors"
            >
              Generate Story
            </a>
            <a
              href="#examples"
              className="hover:text-purple-600 transition-colors"
            >
              Story Examples
            </a>
            <a
              href="#about"
              className="hover:text-purple-600 transition-colors"
            >
              About
            </a>
          </nav>
  
          {/* CTA Button */}
          <div className="hidden sm:block">
            <a
              href="#create"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded-xl shadow-md hover:from-purple-600 hover:to-pink-600 transition-all active:scale-[0.97]"
            >
              Start Magic ✨
            </a>
          </div>
        </div>
      </header>
    );
  }
  