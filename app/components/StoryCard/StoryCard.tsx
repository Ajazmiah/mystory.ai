interface StoryCardProps {
  story: {
    title: string;
    body: string;
  };
}

export default function StoryCard({ story }: StoryCardProps) {
  if (!story) return null;

  return (
    <div className="mt-10 max-w-3xl mx-auto p-6 sm:p-8 bg-gradient-to-br from-white/80 via-purple-50/70 to-pink-50/70 backdrop-blur-xl border border-white/80 shadow-2xl rounded-3xl relative overflow-hidden">

      {/* Floating decorative shapes */}
      <div className="absolute -top-6 -left-6 w-24 h-24 bg-pink-300/30 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-300/30 blur-3xl rounded-full"></div>

      {/* Header */}
      <div className="relative flex items-center gap-3 mb-6">
        <span className="text-3xl">✨</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-purple-700 drop-shadow">
         {story.title}
        </h2>
      </div>

      {/* Story Content */}
      <div className="relative text-slate-800 whitespace-pre-line leading-relaxed text-base sm:text-lg font-medium space-y-3">
        {story.body}
      </div>

      {/* Bottom illustrations */}
      <div className="relative mt-10 flex justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="w-28 h-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
        </div>
      </div>
    </div>
  );
}
