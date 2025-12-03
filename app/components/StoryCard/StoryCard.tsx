import StoryPage from "./StoryPage";

interface StoryCardProps {
  story: {
    title: string;
    body: string;
  };
}

export default function StoryCard({ story }: StoryCardProps) {
  if (!story) return null;

  console.log(story);

  return (
    <div className="mt-12 max-w-4xl mx-auto px-6 sm:px-0">
      {/* Book Page Container */}
      <div
        className="
        mx-auto bg-white/90 shadow-2xl rounded-2xl border border-purple-200
        p-8 sm:p-12 relative overflow-hidden
        before:absolute before:inset-0 before:bg-[url('/paper-texture.png')] before:opacity-20 before:pointer-events-none
      "
      >
        {/* Page Fold Effect */}
        <div
          className="
          absolute top-0 left-0 w-full h-10 
          bg-gradient-to-b from-white/60 to-transparent
          pointer-events-none
        "
        ></div>

        <div
          className="
          absolute bottom-0 left-0 w-full h-12 
          bg-gradient-to-t from-purple-100/40 to-transparent
          pointer-events-none
        "
        ></div>

        {/* Title */}
        <h2
          className="
          text-center font-serif text-3xl sm:text-4xl font-extrabold
          text-purple-700 tracking-wide mb-8 drop-shadow-sm
        "
        >
          {story.title}
        </h2>

        {/* Divider */}
        <div className="w-24 mx-auto h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-10"></div>

        {/* Story Body */}
        <StoryPage storyBody={story.body} />

        {/* Decorative Bottom Flourish */}
        <div className="mt-12 flex justify-center">
          <div className="w-36 h-1 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
