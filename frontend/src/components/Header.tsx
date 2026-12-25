"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FlashLogo from "@/components/FlashLogo";

const nav = [
  { href: "/candidates", label: "For candidates" },
  { href: "/employers", label: "For employers" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
];

function ThemeToggle({
  onToggle,
  className = "",
}: {
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`lightning-edge theme-toggle grid h-10 w-10 place-items-center rounded-full border border-[#bcc7c0] transition ${className}`}
      onClick={onToggle}
      aria-label="Toggle between night and light themes"
    >
      <svg viewBox="0 0 24 24" className="theme-icon-sun h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="theme-icon-moon h-5 w-5" fill="none" aria-hidden="true">
          <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.7 8.7 0 1 0 20.2 15.1Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("hotspot-theme");
    document.documentElement.dataset.theme = savedTheme === "night" ? "night" : "day";
  }, []);

  function toggleTheme() {
    const nextTheme = document.documentElement.dataset.theme === "night" ? "day" : "night";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("hotspot-theme", nextTheme);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#dde5df]/80 bg-[#f8faf8]/95 backdrop-blur">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Hotspot home">
          <FlashLogo />
          <span className="text-[21px] font-black tracking-[-0.04em]">Hotspot</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="lightning-edge rounded-full px-3 py-2 text-[14px] font-bold text-[#405149] transition hover:text-[#10211c]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="lightning-edge rounded-full px-3 py-2 text-[14px] font-bold text-[#405149]">Contact</Link>
          <ThemeToggle onToggle={toggleTheme} />
          <Link href="/login" className="lightning-edge rounded-full border border-[#bcc7c0] px-5 py-2.5 text-[14px] font-bold transition hover:border-[#18382d]">
            Log in
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle onToggle={toggleTheme} />
          <button
            type="button"
            className="lightning-edge grid h-10 w-10 place-items-center rounded-full border border-[#bcc7c0]"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            <span className="flex flex-col gap-1.5">
              <span className={`h-0.5 w-5 bg-[#18382d] transition ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 w-5 bg-[#18382d] transition ${open ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-5 bg-[#18382d] transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#dde5df] bg-[#f8faf8] px-5 py-5 lg:hidden">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-1">
            {[...nav, { href: "/contact", label: "Contact" }].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="lightning-edge rounded-xl px-3 py-3 text-[15px] font-bold hover:bg-white">
                {item.label}
              </Link>
            ))}
            <Link href="/login" onClick={() => setOpen(false)} className="lightning-edge mt-3 rounded-full bg-[#18382d] px-5 py-3 text-center text-sm font-bold text-white">
              Log in
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
