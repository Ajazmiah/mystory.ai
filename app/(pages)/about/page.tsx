import type { Metadata } from "next";
import Link from "next/link";
import Page from "@/app/components/Page/Page";

export const metadata: Metadata = {
  title: "About HootNook",
  description:
    "HootNook is a learning buddy for kids: ask a question, make your own story, and check what you learned with a quiz.",
};

const features = [
  {
    title: "Ask anything",
    body: "Curious about volcanoes, planets or why cats purr? Ask a question and get a short, clear answer written for kids.",
    color: "bg-sky",
  },
  {
    title: "Make a story",
    body: "Pick a hero, a reading age and a story idea, and HootNook writes a brand-new story just for you.",
    color: "bg-sun-soft",
  },
  {
    title: "Take a quiz",
    body: "Every story comes with a short quiz, so readers can check what they remember and have fun doing it.",
    color: "bg-leaf-soft",
  },
];

export default function AboutPage() {
  return (
    <Page eyebrow="About" title="A cozy nook for curious kids.">
      <p className="max-w-[62ch] text-lg leading-relaxed text-ink-soft sm:text-xl">
        HootNook is a learning buddy for kids. It turns big questions into
        simple answers and turns story ideas into short stories made for each
        reader.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-3">
        {features.map((f) => (
          <li
            key={f.title}
            className={`rounded-3xl border-2 border-ink p-5 ${f.color}`}
          >
            <h2 className="font-display text-lg font-bold">{f.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {f.body}
            </p>
          </li>
        ))}
      </ul>

      <section className="mt-10 rounded-[28px] border-2 border-ink bg-paper p-6 shadow-sticker-lg sm:p-8">
        <h2 className="font-display text-2xl font-extrabold">
          Safe for kids, built with care
        </h2>
        <p className="mt-3 max-w-[62ch] leading-relaxed text-ink-soft">
          Every story idea is checked before a story is written. If an idea
          isn&apos;t right for kids, HootNook asks for a different one. Story
          ideas are kept short, and the stories are written for the reading
          age you choose.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/generate"
          className="rounded-full border-2 border-ink bg-ink px-5 py-3 font-bold text-paper"
        >
          Make a story
        </Link>
        <Link
          href="/"
          className="rounded-full border-2 border-ink px-5 py-3 font-bold hover:bg-sky"
        >
          Ask a question
        </Link>
      </div>
    </Page>
  );
}
