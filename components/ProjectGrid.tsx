"use client";

import Image from "next/image";
import { settings, type Project } from "@/lib/settings";
import { track } from "@/lib/track";

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        track("ViewContent", {
          content_name: project.title,
          content_category: project.tag,
        })
      }
      className="group relative flex w-[260px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-canvas-raised)] transition-transform duration-500 ease-[var(--ease-apple)] hover:-translate-y-1.5 sm:w-[300px]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="300px"
          className="object-cover transition-transform duration-700 ease-[var(--ease-apple)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-canvas-raised)] via-transparent to-transparent opacity-90" />
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowIcon />
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-end p-4">
        <div className="mb-1.5 flex items-center gap-2 text-[11px] text-[color:var(--color-porcelain-dim)]">
          <span className="rounded-full border border-[color:var(--color-line)] px-2 py-0.5">
            {project.tag}
          </span>
          <span>{project.year}</span>
        </div>
        <h3 className="font-display text-base font-medium">{project.title}</h3>
        <p className="mt-1 text-xs text-[color:var(--color-porcelain-dim)]">
          {project.description}
        </p>
      </div>
    </a>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProjectGrid() {
  return (
    <section id="work" className="section-pad relative border-t border-[color:var(--color-line)] py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--color-accent)]">
              Recent work
            </div>
            <h2 className="text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium tracking-tight">
              Quelques projets que j&apos;ai r&eacute;alis&eacute;s r&eacute;cemment.
            </h2>
          </div>
        </div>

        <div className="-mx-[clamp(1.25rem,5vw,6rem)] flex gap-4 overflow-x-auto px-[clamp(1.25rem,5vw,6rem)] pb-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {settings.projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
