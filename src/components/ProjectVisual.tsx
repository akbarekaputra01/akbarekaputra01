import Image from "next/image";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Cpu,
  Database,
  Globe,
  Lock,
  MessageSquare,
  ShieldCheck,
  Utensils,
  Wifi,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectVisualProps {
  project: ProjectItem;
  featured?: boolean;
}

export function ProjectVisual({ project, featured = false }: ProjectVisualProps) {
  if (project.visualKind === "image" && project.imagePath) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#0B0B0C]">
        <Image
          src={project.imagePath}
          alt={project.imageAlt ?? `${project.title} preview`}
          fill
          sizes={featured ? "(max-width: 768px) 100vw, 560px" : "(max-width: 768px) 100vw, 380px"}
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (project.visualKind === "architecture-rag") {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-[18px] bg-[#0B0B0C] p-[20px] text-white sm:p-[24px]">
        <div className="flex items-center justify-between gap-[8px]">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FEAD1E]">
            Human-in-the-Loop RAG
          </span>
          <span className="rounded-md bg-white/[0.08] px-[8px] py-[4px] font-mono text-[11px] text-white/75">
            UU PDP Ready
          </span>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-[8px]">
          <div className="rounded-xl border border-white/[0.09] bg-[#141417] p-[12px]">
            <MessageSquare className="h-[18px] w-[18px] text-[#FEAD1E]" />
            <p className="mt-[10px] font-mono text-[11px] font-semibold text-white">
              Channels
            </p>
            <p className="mt-[2px] text-[11px] text-white/55">WA · IG · Mail</p>
          </div>
          <ArrowRight className="h-[14px] w-[14px] shrink-0 text-white/35" />
          <div className="rounded-xl border border-[#FEAD1E]/45 bg-[#141417] p-[12px]">
            <ShieldCheck className="h-[18px] w-[18px] text-[#FEAD1E]" />
            <p className="mt-[10px] font-mono text-[11px] font-semibold text-white">
              PII + RAG
            </p>
            <p className="mt-[2px] text-[11px] text-white/55">Mask · Retrieve</p>
          </div>
          <ArrowRight className="h-[14px] w-[14px] shrink-0 text-white/35" />
          <div className="rounded-xl border border-white/[0.09] bg-[#141417] p-[12px]">
            <Database className="h-[18px] w-[18px] text-white/85" />
            <p className="mt-[10px] font-mono text-[11px] font-semibold text-white">
              Drafts
            </p>
            <p className="mt-[2px] text-[11px] text-white/55">Agent Review</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[8px] border-t border-white/[0.08] pt-[12px] font-mono text-[11px] text-white/55">
          <span>Starter · Web App</span>
          <span>Pro · Chrome MV3</span>
          <span className="text-[#FEAD1E]">Enterprise · Docker</span>
        </div>
      </div>
    );
  }

  if (project.visualKind === "architecture-iot") {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-[18px] bg-[#0B0B0C] p-[20px] text-white sm:p-[24px]">
        <div className="flex items-center justify-between gap-[8px]">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FEAD1E]">
            ESP32 Access Control
          </span>
          <span className="inline-flex items-center gap-[5px] rounded-md bg-white/[0.08] px-[8px] py-[4px] font-mono text-[11px] text-white/75">
            <Lock className="h-[11px] w-[11px] text-[#FEAD1E]" />
            MQTT TLS
          </span>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-[8px]">
          <div className="rounded-xl border border-white/[0.09] bg-[#141417] p-[12px]">
            <Cpu className="h-[18px] w-[18px] text-[#FEAD1E]" />
            <p className="mt-[10px] font-mono text-[11px] font-semibold text-white">
              Edge Node
            </p>
            <p className="mt-[2px] text-[11px] text-white/55">RC522 · Reed</p>
          </div>
          <ArrowRight className="h-[14px] w-[14px] shrink-0 text-white/35" />
          <div className="rounded-xl border border-[#FEAD1E]/45 bg-[#141417] p-[12px]">
            <Wifi className="h-[18px] w-[18px] text-[#FEAD1E]" />
            <p className="mt-[10px] font-mono text-[11px] font-semibold text-white">
              EMQX Cloud
            </p>
            <p className="mt-[2px] text-[11px] text-white/55">TLS Broker</p>
          </div>
          <ArrowRight className="h-[14px] w-[14px] shrink-0 text-white/35" />
          <div className="rounded-xl border border-white/[0.09] bg-[#141417] p-[12px]">
            <Activity className="h-[18px] w-[18px] text-white/85" />
            <p className="mt-[10px] font-mono text-[11px] font-semibold text-white">
              Audit UI
            </p>
            <p className="mt-[2px] text-[11px] text-white/55">SSE · SQLite</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[8px] border-t border-white/[0.08] pt-[12px] font-mono text-[11px] text-white/55">
          <span>Relay 5V + Solenoid 12V</span>
          <span className="text-[#FEAD1E]">Live State Machine</span>
        </div>
      </div>
    );
  }

  if (project.visualKind === "ui-rabkaera") {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-[18px] bg-[#0B0B0C] p-[18px] text-white">
        <div className="flex items-center justify-between rounded-lg bg-[#141417] px-[12px] py-[8px]">
          <div className="flex items-center gap-[6px]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#FEAD1E]" />
            <span className="font-mono text-[11px] font-semibold text-white">
              rabkaera.vercel.app
            </span>
          </div>
          <Globe className="h-[13px] w-[13px] text-white/50" />
        </div>
        <div className="space-y-[6px] px-[4px]">
          <p className="text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-white">
            Solusi digital untuk{" "}
            <span className="text-[#FEAD1E]">Anda.</span>
          </p>
          <p className="font-mono text-[11px] text-white/55">
            AI · Web · Mobile · IoT Studio
          </p>
        </div>
        <div className="grid grid-cols-3 gap-[8px]">
          <div className="rounded-lg bg-[#141417] px-[10px] py-[8px] font-mono text-[10px] text-white/80">
            Next 16
          </div>
          <div className="rounded-lg bg-[#FEAD1E] px-[10px] py-[8px] font-mono text-[10px] font-bold text-[#0B0B0C]">
            PII Demo
          </div>
          <div className="rounded-lg bg-[#141417] px-[10px] py-[8px] font-mono text-[10px] text-white/80">
            UU PDP
          </div>
        </div>
      </div>
    );
  }

  if (project.visualKind === "ui-nostressia") {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-[18px] bg-[#141417] p-[18px] text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold text-[#FEAD1E]">
            MONOREPO ECOSYSTEM
          </span>
          <span className="font-mono text-[10px] text-white/50">
            FE · BE · ML
          </span>
        </div>
        <div className="space-y-[8px]">
          <div className="flex items-center justify-between rounded-lg bg-[#0B0B0C] px-[12px] py-[9px]">
            <span className="font-mono text-[11px] text-white/85">React + Vite</span>
            <span className="font-mono text-[10px] text-[#FEAD1E]">Web UI</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#0B0B0C] px-[12px] py-[9px]">
            <span className="font-mono text-[11px] text-white/85">FastAPI + MySQL</span>
            <span className="font-mono text-[10px] text-white/50">Azure Blob</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#0B0B0C] px-[12px] py-[9px]">
            <span className="font-mono text-[11px] text-white/85">Scikit-Learn</span>
            <span className="font-mono text-[10px] text-[#FEAD1E]">Inference</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualKind === "ui-aldes") {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-[18px] bg-[#FEAD1E] p-[18px] text-[#0B0B0C]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-[6px] font-mono text-[11px] font-bold uppercase tracking-[0.04em]">
            <Utensils className="h-[14px] w-[14px]" />
            Aldes Burger
          </span>
          <span className="rounded-md bg-[#0B0B0C] px-[8px] py-[3px] font-mono text-[10px] font-semibold text-white">
            LIVE ORDER
          </span>
        </div>
        <div className="space-y-[8px]">
          <div className="rounded-xl bg-[#0B0B0C] p-[12px] text-white">
            <p className="font-mono text-[10px] text-[#FEAD1E]">ORDER FLOW</p>
            <p className="mt-[4px] text-[13px] font-semibold">
              Custom Builder -&gt; Midtrans -&gt; Kitchen
            </p>
          </div>
          <div className="flex gap-[8px] font-mono text-[10px] font-bold">
            <span className="flex-1 rounded-lg bg-white/85 px-[10px] py-[7px] text-center">
              Real-Time Queue
            </span>
            <span className="flex-1 rounded-lg bg-white/85 px-[10px] py-[7px] text-center">
              Admin Panel
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ui-hmda
  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-[18px] bg-[#0B0B0C] p-[18px] text-white">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-[6px] font-mono text-[11px] font-semibold text-[#FEAD1E]">
          <BarChart3 className="h-[14px] w-[14px]" />
          HMDA KDD
        </span>
        <span className="font-mono text-[11px] text-white/60">16M+ records</span>
      </div>
      <div className="flex h-[68px] items-end gap-[8px] pt-[8px]">
        {[38, 62, 48, 86, 72, 95, 64].map((height, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-t-[5px]"
            style={{
              height: `${height}%`,
              backgroundColor: idx === 5 ? "#FEAD1E" : "rgba(255,255,255,0.16)",
            }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-white/[0.08] pt-[10px] font-mono text-[10px] text-white/55">
        <span>5-Phase Pipeline</span>
        <span>Mining Expo</span>
      </div>
    </div>
  );
}
