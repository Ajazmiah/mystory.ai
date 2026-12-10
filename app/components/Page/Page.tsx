import React from "react";

function Page({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-4 pt-10 pb-24 sm:px-6 sm:pt-14">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold text-ink-soft">{eyebrow}</p>
      )}
      <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl">
        {title}
      </h1>
      <div className="mt-8">{children}</div>
    </main>
  );
}

export default Page;
