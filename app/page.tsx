import Composer from "./components/Composer/Composer";

const steps = [
  {
    title: "Ask anything",
    body: "Type a question about history, science, nature or anything else you're curious about.",
    tone: "bg-sun",
  },
  {
    title: "Read a short answer",
    body: "Get a clear answer that fits in a couple of paragraphs. We check the web when a question needs fresh facts.",
    tone: "bg-paper",
  },
  {
    title: "Quiz yourself",
    body: "Answer up to five quick questions to see how much you remember.",
    tone: "bg-leaf-soft",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 pt-12 pb-24 sm:px-6 sm:pt-20">
      <Composer />

      <section aria-labelledby="how-heading" className="mt-24">
        <h2
          id="how-heading"
          className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
        >
          How learning works
        </h2>
        <ol className="mt-6 grid gap-5 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`relative rounded-3xl border-2 border-ink p-6 ${step.tone}`}
            >
              <span
                aria-hidden
                className="absolute -top-4 left-5 grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-ink font-display font-bold text-paper"
              >
                {i + 1}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold">
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
