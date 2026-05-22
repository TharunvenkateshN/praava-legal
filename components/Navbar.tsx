"use client";
// components/Navbar.tsx

import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Scale } from "lucide-react";

const navLinks = [
  { label: "Platform",    href: "#platform" },
  { label: "AI Drafting", href: "#ai-drafting" },
  { label: "Security",    href: "#security" },
  { label: "Pricing",     href: "#pricing" },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();

  return (
    <header
      className="sticky top-0 z-50 w-full
        bg-[var(--bg)]/80 backdrop-blur-xl
        border-b border-[var(--border)]
        transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-14 h-[68px] flex items-center justify-between">

        {/* ── Brand ── */}
        <a href="/" className="flex items-center gap-2.5 group" aria-label="Praava Legal home">
          {/* Logo mark */}
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0
              bg-[var(--accent-gold)]
              shadow-[0_4px_14px_rgba(245,158,11,0.40)]
              group-hover:shadow-[0_6px_20px_rgba(245,158,11,0.55)]
              transition-shadow duration-200"
          >
            <Scale size={18} strokeWidth={2.5} className="text-white" />
          </div>
          <span className="font-space font-black text-[17px] tracking-tight text-[var(--text-primary)]">
            Praava<span className="text-[var(--accent-gold)]">Legal</span>
          </span>
        </a>

        {/* ── Nav links (desktop) ── */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3.5 py-2 rounded-lg text-sm font-space font-medium
                text-[var(--text-secondary)]
                hover:text-[var(--accent-gold)]
                hover:bg-[var(--accent-gold)]/10
                transition-all duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ── Right: theme toggle + CTA ── */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="w-9 h-9 rounded-xl flex items-center justify-center
              text-[var(--text-secondary)]
              hover:text-[var(--accent-gold)]
              hover:bg-[var(--accent-gold)]/10
              transition-all duration-200"
          >
            {theme === "dark"
              ? <Sun size={18} strokeWidth={2} />
              : <Moon size={18} strokeWidth={2} />
            }
          </button>

          {/* Login (ghost) */}
          <a
            href="#"
            className="hidden sm:block px-4 py-2 rounded-xl text-sm font-space font-bold
              text-[var(--text-secondary)]
              hover:text-[var(--accent-gold)]
              hover:bg-[var(--accent-gold)]/10
              transition-all duration-200"
          >
            Log in
          </a>

          {/* CTA */}
          <a
            href="#"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-space font-bold
              bg-[var(--accent-gold)] text-white
              shadow-[0_4px_14px_rgba(245,158,11,0.40)]
              hover:shadow-[0_6px_20px_rgba(245,158,11,0.55)]
              hover:-translate-y-0.5
              active:translate-y-0
              transition-all duration-200"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}
