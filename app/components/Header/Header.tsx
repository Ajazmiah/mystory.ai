"use client";

import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Generate Story", href: "/generate" },
  { label: "About", href: "#about" },
];

const ctaItem: NavItem = {
  label: "Start Magic ✨",
  href: "#create",
};

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white backdrop-blur-md border-b border-white/60 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shadow-md">
            <span className="text-white text-xl font-bold">✨</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            MyStory<span className="text-purple-500">.ai</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-700">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-purple-600 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden sm:block">
          <a
            href={ctaItem.href}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded-xl shadow-md hover:from-purple-600 hover:to-pink-600 transition-all active:scale-[0.97]"
          >
            {ctaItem.label}
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="sm:hidden flex flex-col gap-1.5"
          aria-label="Toggle menu"
        >
          <span className={`h-0.5 w-6 bg-slate-800 transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`h-0.5 w-6 bg-slate-800 transition-all ${isOpen ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-slate-800 transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="sm:hidden px-4 pb-4 space-y-4 bg-white border-t border-slate-100">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block text-slate-700 hover:text-purple-600"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            href={ctaItem.href}
            className="block text-center bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded-xl shadow-md"
            onClick={() => setIsOpen(false)}
          >
            {ctaItem.label}
          </a>
        </div>
      )}
    </header>
  );
}