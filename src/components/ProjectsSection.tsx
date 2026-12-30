"use client";

import { useState } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";

function slugifyCategory(category: ProjectCategory): string {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: ProjectItem;
  featured?: boolean;
}) {
  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-[24px] bg-[#F6F5F2] p-[18px] transition-transform duration-200 hover:-translate-y-[2px] sm:p-[22px] ${
        featured ? "border border-[#0B0B0C]/[0.06]" : ""
      }`}
    >
      <div>
        <ProjectVisual project={project} featured={featured} />

        <div className="mt-[20px] flex items-center justify-between gap-[10px]">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#52525B]">
            {project.highlight ?? project.category}
          </span>
          <span className="font-mono text-[12px] text-[#52525B]">
            {project.year}
          </span>
        </div>

        <h3
          className={`mt-[8px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0B0B0C] ${
            featured ? "text-[24px]" : "text-[20px]"
          }`}
        >
          {project.title}
        </h3>

        <p className="mt-[10px] text-[14.5px] leading-[1.6] text-[#52525B]">
          {project.summary}
        </p>
      </div>

      <div className="mt-[20px]">
        <div className="flex flex-wrap gap-[6px]">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#FFFFFF] px-[11px] py-[5px] font-mono text-[11.5px] text-[#0B0B0C]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-[18px] flex flex-wrap items-center gap-[10px] border-t border-[#0B0B0C]/[0.08] pt-[16px]">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[6px] rounded-full bg-[#0B0B0C] px-[15px] py-[9px] text-[12.5px] font-medium leading-none text-white transition-colors hover:bg-[#0B0B0C]/85"
          >
            <Code2 className="h-[13px] w-[13px] text-[#FEAD1E]" />
            <span>Repository</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[5px] rounded-full bg-[#FFFFFF] px-[15px] py-[9px] text-[12.5px] font-semibold leading-none text-[#0B0B0C] transition-colors hover:bg-[#FEAD1E]"
            >
              <span>{project.liveLabel ?? "Live Demo"}</span>
              <ArrowUpRight className="h-[13px] w-[13px]" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const featuredProjects = projects.filter((p) => p.featured);
  const gridProjects =
    activeCategory === "All"
      ? projects.filter((p) => !p.featured)
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className="scroll-mt-[72px] bg-[#FFFFFF] py-[55px] text-[#0B0B0C] lg:py-[89px]"
    >
      <div className="mx-auto max-w-[1200px] px-[21px] md:px-[34px]">
        <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[34px]">
          <div className="max-w-[540px]">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#52525B]">
              01 / Selected Work
            </p>
            <h2 className="mt-[10px] text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0B0B0C] sm:text-[40px]">
              Systems built from hardware edge to production UI.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-[8px] lg:shrink-0 lg:flex-nowrap"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  id={`filter-${slugifyCategory(category)}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-[16px] py-[9px] font-mono text-[12px] font-semibold leading-none transition-colors ${
                    isActive
                      ? "bg-[#0B0B0C] text-[#FEAD1E]"
                      : "bg-[#F6F5F2] text-[#52525B] hover:text-[#0B0B0C]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {activeCategory === "All" && (
          <div className="mt-[34px] grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:mt-[48px] lg:gap-[30px]">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>
        )}

        <div
          id="projects-grid"
          className={`grid grid-cols-1 gap-[21px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[26px] ${
            activeCategory === "All" ? "mt-[24px] lg:mt-[30px]" : "mt-[34px] lg:mt-[48px]"
          }`}
        >
          {gridProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
