import StoryForm from "@/app/components/StoryForm/StoryForm";

export default function Generate() {
  return (
    <main className="mx-auto max-w-3xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16">
      <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
        Let&apos;s make a story together.
      </h1>
      <p className="mt-3 text-lg text-ink-soft">
        Pick a hero and a topic, and we&apos;ll write a story just for you.
      </p>
      <div className="mt-8 rounded-[28px] border-2 border-ink bg-paper p-5 shadow-sticker-lg sm:p-8">
        <StoryForm />
      </div>
    </main>
  );
}
