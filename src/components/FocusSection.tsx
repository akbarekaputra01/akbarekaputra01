import { Bot, Cpu, Globe, Smartphone } from "lucide-react";
import { focusAreas } from "@/data/portfolio";

const iconMap = {
  bot: Bot,
  globe: Globe,
  smartphone: Smartphone,
  cpu: Cpu,
};

export function FocusSection() {
  return (
    <section
      id="focus"
      className="scroll-mt-[72px] bg-[#F6F5F2] py-[55px] text-[#0B0B0C] lg:py-[89px]"
    >
      <div className="mx-auto max-w-[1200px] px-[21px] md:px-[34px]">
        <div className="max-w-[660px]">
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#52525B]">
            02 / Engineering Focus
          </p>
          <h2 className="mt-[10px] text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0B0B0C] sm:text-[42px]">
            Four disciplines I connect into one working product.
          </h2>
        </div>

        <div className="mt-[34px] grid grid-cols-1 gap-[21px] md:grid-cols-2 lg:mt-[48px] lg:gap-[26px]">
          {focusAreas.map((area) => {
            const Icon = iconMap[area.icon];
            return (
              <article
                key={area.number}
                className="flex flex-col justify-between rounded-[24px] bg-[#FFFFFF] p-[24px] transition-transform duration-200 hover:-translate-y-[2px] sm:p-[32px]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-2xl bg-[#0B0B0C] text-[#FEAD1E]">
                      <Icon className="h-[21px] w-[21px]" />
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-[#52525B]">
                      {area.number}
                    </span>
                  </div>

                  <h3 className="mt-[22px] text-[22px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#0B0B0C]">
                    {area.title}
                  </h3>

                  <p className="mt-[11px] text-[15px] leading-[1.618] text-[#52525B]">
                    {area.description}
                  </p>
                </div>

                <div className="mt-[22px] flex flex-wrap gap-[8px]">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F6F5F2] px-[12px] py-[6px] font-mono text-[11.5px] text-[#0B0B0C]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
