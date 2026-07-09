import { settings } from "@/lib/settings";
import Hero from "@/components/Hero";
import LeadForm from "@/components/LeadForm";
import ProjectGrid from "@/components/ProjectGrid";

export default function Home() {
  return (
    <main className="relative">
      <div className="hero-glow" />

      <header className="section-pad relative z-10 flex items-center justify-between pt-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--color-accent-soft)] text-xs font-semibold text-[color:var(--color-accent)]">
            {settings.avatarInitials}
          </span>
          <span className="font-display text-sm font-medium tracking-tight">
            {settings.name}
          </span>
        </div>
        <span className="hidden text-xs text-[color:var(--color-porcelain-dim)] sm:block">
          {settings.role} · {settings.location}
        </span>
      </header>

      <section className="section-pad relative z-10 mx-auto grid min-h-[88svh] max-w-[1200px] grid-cols-1 items-center gap-12 py-14 lg:grid-cols-2 lg:gap-16">
        <Hero />
        <LeadForm />
      </section>

      <ProjectGrid />

      <footer className="section-pad relative z-10 py-8 text-center text-xs text-[color:var(--color-porcelain-dim)]">
        © {new Date().getFullYear()} {settings.name}. Built in {settings.location}.
      </footer>
    </main>
  );
}
