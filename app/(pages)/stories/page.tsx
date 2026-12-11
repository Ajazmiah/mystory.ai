import Link from "next/link";
import { supabase } from "@/app/lib/supabase";
import { splitStoryIntoPages } from "@/app/utils/storyPages";

type Story = {
  id: number;
  title: string;
  body: string;
};

const tones = ["bg-sun-soft", "bg-bubble-soft", "bg-leaf-soft", "bg-paper"];

export default async function StoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const query = (await searchParams).q?.trim().slice(0, 300) ?? "";

  // TODO: when `query` is set, search stories by meaning instead of listing the latest.
  const { data: stories, error } = await supabase
    .from("stories")
    .select("id,title,body")
    .limit(2)
    .order("id", { ascending: false });

  return (
    <main className="mx-auto max-w-5xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          My stories
        </h1>
        <Link
          href="/generate"
          className="sticker rounded-2xl bg-bubble px-5 py-2.5 font-display font-bold"
        >
          Make a new story
        </Link>
      </div>

      <form role="search" action="/stories" className="mt-8 flex gap-3">
        <label htmlFor="q" className="sr-only">
          Search stories
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Describe a story: a brave bunny who explores the ocean…"
          className="min-w-0 flex-1 rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-lg placeholder:text-cloud focus:bg-bubble-soft focus:outline-none"
        />
        <button
          type="submit"
          className="sticker rounded-2xl bg-sun px-5 py-2.5 font-display font-bold"
        >
          Search
        </button>
      </form>

      {error ? (
        <p className="mt-10 rounded-3xl border-2 border-ink bg-berry-soft p-6 font-bold">
          Your stories didn&apos;t load. Refresh the page to try again.
        </p>
      ) : !stories || stories.length === 0 ? (
        <div className="mt-10 rounded-[28px] border-2 border-dashed border-ink bg-paper p-10 text-center">
          <p className="font-display text-2xl font-bold">
            {query ? "No matching stories" : "No stories yet"}
          </p>
          <p className="mt-2 text-ink-soft">
            {query
              ? "Try describing it a different way, or make it yourself!"
              : "Make your first story and it will show up here."}
          </p>
        </div>
      ) : (
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story: Story, i) => (
            <li key={story.id}>
              <Link
                href={`/story/${story.id}`}
                className={`sticker block h-full rounded-3xl p-6 ${tones[i % tones.length]}`}
              >
                <h2 className="font-display text-xl font-bold leading-snug">
                  {story.title}
                </h2>
                <p className="mt-3 line-clamp-3 leading-relaxed text-ink-soft">
                  {splitStoryIntoPages(story.body)[0]}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
