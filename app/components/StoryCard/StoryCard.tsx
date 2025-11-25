interface StoryCardProps {
  story: string;
}

export default function StoryCard({ story }: StoryCardProps) {
  if (!story) return null;

  return (
    <div className="mt-8 max-w-3xl mx-auto p-6 sm:p-8 bg-white/60 backdrop-blur-lg border border-white/60 shadow-xl rounded-3xl">
      {/* Title */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">📖</span>
        <h2 className="text-xl sm:text-2xl font-bold text-purple-700">
          Your Magical Story
        </h2>
      </div>

      {/* Story Text */}
      <div className="text-slate-700 whitespace-pre-line leading-relaxed text-sm sm:text-base">
        {story}
      </div>

      {/* Footer decoration */}
      <div className="mt-6 flex justify-center">
        <div className="w-24 h-1 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
      </div>
    </div>
  );
}
