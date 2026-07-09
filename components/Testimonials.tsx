import { settings } from "@/lib/settings";

export default function Testimonials() {
  return (
    <section className="section-pad relative py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {settings.testimonials.map((t) => (
            <figure
              key={t.name}
              className="glass flex flex-col justify-between rounded-3xl p-8"
            >
              <blockquote className="font-display text-lg leading-relaxed">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 text-sm text-[color:var(--color-porcelain-dim)]">
                <span className="font-medium text-[color:var(--color-porcelain)]">
                  {t.name}
                </span>{" "}
                — {t.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
