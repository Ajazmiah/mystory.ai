export default function LoadingComponent({
  loadingText,
}: {
  loadingText: string;
}) {
  return (
    <div
      role="status"
      className="flex min-h-[calc(100vh-66px)] flex-col items-center justify-center px-4 text-center"
    >
      <div className="flex gap-2.5" aria-hidden>
        {["bg-sun", "bg-bubble", "bg-leaf"].map((c, i) => (
          <span
            key={c}
            className={`h-5 w-5 animate-bounce rounded-full border-2 border-ink ${c}`}
            style={{ animationDelay: `${i * 140}ms` }}
          />
        ))}
      </div>
      <p className="mt-6 font-display text-2xl font-bold first-letter:uppercase">
        {loadingText}…
      </p>
      <p className="mt-2 max-w-xs text-ink-soft">
        This takes a few seconds.
      </p>
    </div>
  );
}
