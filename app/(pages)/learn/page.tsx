import Link from "next/link";
import QuizSetup from "@/app/components/QuizSetup/QuizSetup";

// UI preview: everything below is sample content until answer generation
// (direct answer vs. web search) is wired up.
const sample = {
  question: "Why do earthquakes happen?",
  source: "web" as "web" | "direct",
  sources: [
    { title: "Earthquakes for kids", site: "usgs.gov" },
    { title: "Plate tectonics", site: "natgeokids.com" },
  ],
  paragraphs: [
    "The ground under our feet is made of giant pieces of rock called tectonic plates. They fit together like a puzzle and move very slowly, about as fast as your fingernails grow. Sometimes two plates get stuck while they push or slide past each other. Pressure builds up until the rock suddenly slips, sending shaking waves called seismic waves through the ground. That shaking is an earthquake!",
    "The place underground where the slip starts is called the focus. The spot on the surface right above it is the epicenter, and that is usually where the shaking is strongest.",
  ],
  words: [
    { term: "Tectonic plates", meaning: "Huge slabs of rock that make up Earth's outer shell." },
    { term: "Seismic waves", meaning: "Waves of energy that travel through the ground." },
    { term: "Epicenter", meaning: "The point on the surface right above where a quake starts." },
  ],
};

export default async function LearnPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; length?: string }>;
}) {
  const { q, length } = await searchParams;
  const question = q?.trim() || sample.question;
  const wordTarget = length === "long" ? 300 : 100;
  const wordCount = sample.paragraphs.join(" ").split(/\s+/).length;

  return (
    <main className="mx-auto max-w-5xl px-4 pt-10 pb-24 sm:px-6 sm:pt-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold text-ink-soft hover:bg-paper hover:text-ink"
      >
        <span aria-hidden>←</span> Ask something else
      </Link>

      <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl">
        {question}
      </h1>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_300px]">
        <article className="rounded-[28px] border-2 border-ink bg-paper p-6 shadow-sticker-lg sm:p-10">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
            <SourceBadge source={sample.source} />
            <span className="rounded-full border-2 border-cloud px-3 py-1 font-bold text-ink-soft">
              {wordCount} of ~{wordTarget} words
            </span>
          </div>

          <div className="max-w-[62ch] space-y-5 text-lg leading-[1.75] sm:text-xl">
            {sample.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {sample.source === "web" && (
            <div className="mt-8 border-t-2 border-dashed border-cloud pt-5">
              <h2 className="text-sm font-bold text-ink-soft">
                Where this came from
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {sample.sources.map((s) => (
                  <li
                    key={s.site}
                    className="rounded-xl border-2 border-cloud bg-sky px-3 py-2 text-sm"
                  >
                    <span className="font-bold">{s.title}</span>{" "}
                    <span className="text-ink-soft">{s.site}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>

        <aside className="space-y-6">
          <QuizSetup />

          <section className="rounded-3xl border-2 border-ink bg-sun-soft p-5">
            <h2 className="font-display text-lg font-bold">Words to know</h2>
            <dl className="mt-3 space-y-3">
              {sample.words.map((w) => (
                <div key={w.term}>
                  <dt className="font-bold">{w.term}</dt>
                  <dd className="text-sm leading-relaxed text-ink-soft">
                    {w.meaning}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </main>
  );
}

function SourceBadge({ source }: { source: "web" | "direct" }) {
  return source === "web" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-leaf-soft px-3 py-1 font-bold">
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
        <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M2.5 10h15M10 2.5c2.5 2.7 2.5 12.3 0 15M10 2.5c-2.5 2.7-2.5 12.3 0 15" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      Checked the web
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-sun-soft px-3 py-1 font-bold">
      Answered from what I know
    </span>
  );
}
