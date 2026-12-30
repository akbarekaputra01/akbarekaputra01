"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
  { label: "GitHub", handle: `@${profile.handle}`, href: profile.github },
  { label: "LinkedIn", handle: "Akbar Eka Putra", href: profile.linkedin },
  { label: "Instagram", handle: `@${profile.handle}`, href: profile.instagram },
  { label: "Rabkaera Studio", handle: "rabkaera.vercel.app", href: profile.companyUrl },
];

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer id="contact" className="scroll-mt-[72px] bg-[#0B0B0C] text-white">
      <div className="mx-auto max-w-[1200px] px-[21px] md:px-[34px]">
        <div className="py-[55px] lg:py-[89px]">
          <div className="grid grid-cols-1 items-end gap-[34px] lg:grid-cols-[61.8fr_38.2fr] lg:gap-[55px]">
            <div>
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#FEAD1E]">
                05 / Contact
              </p>
              <h2 className="mt-[12px] text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[46px]">
                Let&apos;s build something practical together.
              </h2>
              <p className="mt-[18px] max-w-[560px] text-[16px] leading-[1.618] text-white/75 sm:text-[17px]">
                Open to discussing Applied AI, Next.js, FastAPI, Flutter, IoT
                systems, or product architecture. Drop an email or reach out via
                any channel here.
              </p>

              <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-[8px] rounded-full bg-[#FEAD1E] px-[26px] py-[14px] text-[15px] font-semibold leading-none text-[#0B0B0C] transition-transform hover:brightness-105 active:scale-[0.99]"
                >
                  <Mail className="h-[16px] w-[16px]" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-[8px] rounded-full bg-white/[0.09] px-[24px] py-[14px] font-mono text-[13.5px] font-medium leading-none text-white transition-colors hover:bg-white/[0.15]"
                >
                  {copied ? (
                    <>
                      <Check className="h-[15px] w-[15px] text-[#FEAD1E]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-[15px] w-[15px] text-white/70" />
                      <span>{profile.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/[0.08] bg-[#141417] p-[20px] sm:p-[26px]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-white/50">
                Direct Channels
              </p>
              <div className="mt-[16px] space-y-[10px]">
                {links.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-white/[0.04] px-[16px] py-[13px] transition-colors hover:bg-white/[0.08]"
                  >
                    <div>
                      <p className="text-[11.5px] text-white/50">{item.label}</p>
                      <p className="font-mono text-[13.5px] font-medium text-white">
                        {item.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-[17px] w-[17px] text-[#FEAD1E]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-[12px] border-t border-white/[0.08] py-[28px] sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-[10px]">
            <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] bg-[#FEAD1E] text-[13px] font-black text-[#0B0B0C]">
              A
            </span>
            <span className="font-mono text-[13px] font-medium text-white/85">
              {profile.name}
            </span>
          </div>

          <p className="text-[13px] text-white/50">
            © 2026 {profile.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
