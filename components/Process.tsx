import { settings } from "@/lib/settings";
import { SectionHeading } from "@/components/ProjectGrid";

export default function Process() {
  return (
    <section id="process" className="section-pad relative py-28">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="How we'd work together"
          title="From WhatsApp message to launch"
        />

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {settings.process.map((p, i) => (
            <div key={p.step} className="relative pl-6">
              <div className="absolute left-0 top-1 h-full w-px bg-[color:var(--color-line)]" />
              <div className="font-display text-sm text-[color:var(--color-accent)]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-3 font-display text-lg font-medium">{p.step}</h3>
              <p className="mt-2 text-sm text-[color:var(--color-porcelain-dim)]">
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
