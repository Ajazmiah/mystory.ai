// app/stories/page.tsx
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";
import { splitStoryIntoPages } from "@/app/utils/storyPages";

type Story = {
  id: number;
  title: string;
  body: string;
};

export default async function StoriesPage() {
  // Fetch all stories
  const { data: stories, error } = await supabase
    .from("stories")
    .select("id,title,body")
    .limit(2)
    .order("id", { ascending: false });

  if (error) {
    return <p className="text-red-500">Error loading stories</p>;
  }

  if (!stories || stories.length === 0) {
    return <p>No stories found.</p>;
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">All Stories</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {stories.map((story: Story) => (
          <Link
            key={story.id}
            href={`/story/${story.id}`}
            className="block p-4 bg-white rounded-2xl shadow hover:shadow-lg transition-shadow"
          >
            <h2 className="text-lg font-semibold mb-2 text-purple-600">
              {story.title}
            </h2>
            <p className="text-sm text-gray-700 line-clamp-2">
              {splitStoryIntoPages(story.body)[0]}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}