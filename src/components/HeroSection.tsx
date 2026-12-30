import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0121 5v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z" />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="bg-[#0B0B0C] py-[55px] text-white lg:py-[89px]"
    >
      <div className="mx-auto max-w-[1200px] px-[21px] md:px-[34px]">
        <div className="grid grid-cols-1 items-center gap-[42px] lg:grid-cols-[61.8fr_38.2fr] lg:gap-[55px]">
          {/* Left column (61.8%) */}
          <div className="flex flex-col items-start">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.09em] text-[#FEAD1E]">
              {profile.role} · {profile.company}
            </p>

            <h1 className="mt-[18px] text-[44px] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-[58px] lg:text-[68px]">
              Akbar Eka
              <br />
              <span className="relative inline-block">
                Putra.
                <span
                  aria-hidden="true"
                  className="absolute bottom-[-6px] left-0 h-[5px] w-full rounded-full bg-[#FEAD1E]"
                />
              </span>
            </h1>

            <p className="mt-[28px] max-w-[590px] text-[17px] leading-[1.618] text-white/75 sm:text-[19px]">
              {profile.tagline} Building{" "}
              <a
                href={profile.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-[#FEAD1E]/70 underline-offset-4 transition-colors hover:text-[#FEAD1E]"
              >
                Rabkaera
              </a>{" "}
              from {profile.location}, focused on reliable products built for
              daily use.
            </p>

            <div className="mt-[34px] flex flex-wrap items-center gap-[13px]">
              <a
                href="#work"
                id="hero-view-work"
                className="inline-flex items-center justify-center gap-[8px] rounded-full bg-[#FEAD1E] px-[26px] py-[14px] text-[15px] font-semibold leading-none text-[#0B0B0C] transition-transform duration-150 hover:brightness-105 active:scale-[0.99]"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="h-[17px] w-[17px]" />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-github-profile"
                className="inline-flex items-center justify-center gap-[8px] rounded-full bg-white/[0.08] px-[24px] py-[14px] text-[15px] font-medium leading-none text-white transition-colors hover:bg-white/[0.14]"
              >
                <GitHubIcon />
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-[15px] w-[15px] text-white/60" />
              </a>
            </div>

            <div className="mt-[34px] flex flex-wrap items-center gap-[20px] border-t border-white/[0.1] pt-[21px] text-[13px] text-white/60">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[7px] transition-colors hover:text-white"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[7px] transition-colors hover:text-white"
              >
                <InstagramIcon />
                <span>Instagram</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-[7px] transition-colors hover:text-white"
              >
                <Mail className="h-[15px] w-[15px]" />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Right column (38.2%) Editorial Portrait Card */}
          <div className="mx-auto w-full max-w-[390px] lg:mx-0 lg:max-w-none">
            <div className="overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#141417] shadow-[0_28px_64px_rgba(0,0,0,0.45)]">
              <div className="relative flex items-center justify-center bg-[#1B1B1F] px-[26px] pt-[26px] pb-[20px]">
                <div className="relative h-[228px] w-[228px] overflow-hidden rounded-full ring-2 ring-[#FEAD1E]/35">
                  <Image
                    src="/images/akbar-portrait.png"
                    alt="Portrait of Akbar Eka Putra"
                    fill
                    priority
                    sizes="228px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="divide-y divide-white/[0.08] border-t border-white/[0.08] px-[24px] py-[6px]">
                <div className="flex items-center justify-between py-[13px] text-[13px]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/45">
                    Currently
                  </span>
                  <span className="font-medium text-white">
                    AI Agent Assist (RAG)
                  </span>
                </div>
                <div className="flex items-center justify-between py-[13px] text-[13px]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/45">
                    Venture
                  </span>
                  <a
                    href={profile.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[13px] font-semibold text-[#FEAD1E] hover:underline"
                  >
                    rabkaera.vercel.app
                  </a>
                </div>
                <div className="flex items-center justify-between py-[13px] text-[13px]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/45">
                    Base
                  </span>
                  <span className="font-medium text-white/90">
                    {profile.location}
                  </span>
                </div>
                <div className="flex items-center justify-between py-[13px] text-[13px]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/45">
                    GitHub
                  </span>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[13px] text-white/85 hover:text-[#FEAD1E]"
                  >
                    @{profile.handle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
