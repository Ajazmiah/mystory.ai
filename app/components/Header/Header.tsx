"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Ask", href: "/" },
  { label: "Make a story", href: "/generate" },
  { label: "My stories", href: "/stories" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <Logo />
          <span className="font-display text-xl font-extrabold tracking-tight">
            Hoot<span className="text-ink-soft">Nook</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex" aria-label="Main">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                isActive(item.href)
                  ? "bg-ink text-paper"
                  : "text-ink hover:bg-sky"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-ink sm:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <span
            className={`h-0.5 w-5 bg-ink transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-ink transition-opacity ${isOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-ink transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {isOpen && (
        <nav
          className="space-y-1 border-t-2 border-ink px-4 py-3 sm:hidden"
          aria-label="Main"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`block rounded-xl px-4 py-3 font-bold ${
                isActive(item.href) ? "bg-ink text-paper" : "hover:bg-sky"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function Logo() {
  return (
    <span
      aria-hidden
      className="grid h-9 w-9 -rotate-6 place-items-center rounded-xl border-2 border-ink bg-sun shadow-sticker-sm transition-transform group-hover:rotate-0"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M4 5.5C4 4.67 4.67 4 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5v-12ZM13 4h5.5c.83 0 1.5.67 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H13V4Z"
          fill="#1A1D3A"
        />
        <circle cx="16.5" cy="9" r="1.6" fill="#FFCF3F" />
      </svg>
    </span>
  );
}
