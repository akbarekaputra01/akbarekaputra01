import { ArrowUpRight } from "lucide-react";
import { profile, stackGroups } from "@/data/portfolio";

export function AboutStackSection() {
  return (
    <section
      id="about"
      className="scroll-mt-[72px] bg-[#FFFFFF] py-[55px] text-[#0B0B0C] lg:py-[89px]"
    >
      <div className="mx-auto max-w-[1200px] px-[21px] md:px-[34px]">
        <div className="grid grid-cols-1 gap-[42px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-[55px]">
          {/* About column */}
          <div>
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#52525B]">
              03 / About
            </p>
            <h2 className="mt-[10px] text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0B0B0C] sm:text-[42px]">
              Pragmatic builder, curious across hardware and AI.
            </h2>

            <div className="mt-[22px] space-y-[16px] text-[15.5px] leading-[1.68] text-[#52525B]">
              <p>
                I started with programming and robotics in {profile.location},
                shipping everything from RFID smart-admin portals and ESP32
                controllers to cross-platform mobile apps in Flutter, React
                Native, and SwiftUI.
              </p>
              <p>
                Today I lead <strong className="font-semibold text-[#0B0B0C]">Rabkaera</strong>, building
                applied AI tools like AI Agent Assist alongside fast web apps,
                mobile platforms, and IoT integrations that help teams automate
                repetitive work cleanly.
              </p>
              <p>
                I hold onto a simple motto:{" "}
                <em className="font-medium text-[#0B0B0C]">
                  &ldquo;{profile.latinPrinciple}&rdquo;
                </em>{" "}
                ({profile.latinMeaning}). {profile.funFact}
              </p>
            </div>

            <blockquote className="mt-[26px] border-l-[3px] border-[#FEAD1E] pl-[18px]">
              <p className="text-[19px] font-semibold tracking-[-0.015em] text-[#0B0B0C]">
                &ldquo;{profile.quote}&rdquo;
              </p>
              <footer className="mt-[4px] font-mono text-[12px] text-[#52525B]">
                {profile.handle}
              </footer>
            </blockquote>

            {/* Rabkaera venture callout */}
            <div className="mt-[30px] rounded-[24px] bg-[#0B0B0C] p-[24px] text-white sm:p-[28px]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FEAD1E]">
                Venture &amp; Studio
              </p>
              <h3 className="mt-[8px] text-[22px] font-semibold tracking-[-0.015em] text-white">
                Rabkaera Digital Studio
              </h3>
              <p className="mt-[8px] text-[14.5px] leading-[1.6] text-white/70">
                Need a custom RAG assistant, fast business website, mobile app,
                or IoT integration? Explore our studio work and live demos.
              </p>
              <div className="mt-[18px] flex flex-wrap gap-[10px]">
                <a
                  href={profile.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-[6px] rounded-full bg-[#FEAD1E] px-[18px] py-[10px] text-[13px] font-semibold leading-none text-[#0B0B0C] transition-transform hover:brightness-105"
                >
                  <span>rabkaera.vercel.app</span>
                  <ArrowUpRight className="h-[14px] w-[14px]" />
                </a>
                <a
                  href={profile.companyGitHub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-[6px] rounded-full bg-white/[0.1] px-[18px] py-[10px] text-[13px] font-medium leading-none text-white transition-colors hover:bg-white/[0.16]"
                >
                  <span>github.com/rabkaera-hq</span>
                  <ArrowUpRight className="h-[14px] w-[14px]" />
                </a>
              </div>
            </div>
          </div>

          {/* Stack column */}
          <div id="stack" className="scroll-mt-[96px]">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#52525B]">
              04 / Technical Stack
            </p>
            <h2 className="mt-[10px] text-[28px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#0B0B0C] sm:text-[34px]">
              Tools I reach for in production.
            </h2>

            <div className="mt-[26px] space-y-[16px]">
              {stackGroups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-[20px] bg-[#F6F5F2] p-[20px] sm:p-[22px]"
                >
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#52525B]">
                    {group.label}
                  </p>
                  <div className="mt-[12px] flex flex-wrap gap-[8px]">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#FFFFFF] px-[13px] py-[6px] text-[13px] font-medium text-[#0B0B0C]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
