"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Focus", href: "#focus" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0B0B0C]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-[21px] md:px-[34px]">
        <a
          href="#top"
          className="inline-flex items-center gap-[12px] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEAD1E]"
        >
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px] bg-[#FEAD1E] text-[17px] font-black tracking-tight text-[#0B0B0C]">
            A
          </span>
          <span className="font-mono text-[14px] font-semibold tracking-[-0.01em] text-white">
            {profile.handle}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-[28px] md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-white/70 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[10px]">
          <a
            href={profile.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-[4px] rounded-full px-[14px] py-[10px] text-[13px] font-medium text-white/75 transition-colors hover:bg-white/[0.07] hover:text-white lg:inline-flex"
          >
            <span>Rabkaera</span>
            <ArrowUpRight className="h-[14px] w-[14px] text-[#FEAD1E]" />
          </a>

          <a
            href="#contact"
            id="nav-cta-contact"
            className="hidden items-center justify-center rounded-full bg-[#FEAD1E] px-[20px] py-[11px] text-[13px] font-semibold leading-none text-[#0B0B0C] transition-transform duration-150 hover:brightness-105 active:scale-[0.99] sm:inline-flex"
          >
            Get in Touch
          </a>

          <button
            type="button"
            id="nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-white/[0.08] text-white transition-colors hover:bg-white/[0.14] md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B0B0C] px-[21px] py-[21px] md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-[8px]">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-[13px] py-[11px] text-[15px] font-medium text-white/85 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-xl px-[13px] py-[11px] text-[15px] font-medium text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <span>Rabkaera Studio</span>
              <ArrowUpRight className="h-[16px] w-[16px] text-[#FEAD1E]" />
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-[8px] inline-flex items-center justify-center rounded-full bg-[#FEAD1E] px-[21px] py-[13px] text-[14px] font-semibold leading-none text-[#0B0B0C]"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
