import { settings } from "@/lib/settings";
import { WhatsAppInlineButton } from "@/components/WhatsAppButton";

export default function Contact() {
  return (
    <section id="contact" className="section-pad relative py-28">
      <div className="hero-glow opacity-60" />
      <div className="glass relative z-10 mx-auto max-w-[1200px] overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16">
        <h2 className="mx-auto max-w-[20ch] text-[clamp(1.9rem,4.4vw,3.2rem)] font-medium leading-tight tracking-tight">
          Have a project in mind? Let&apos;s talk on WhatsApp.
        </h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-[color:var(--color-porcelain-dim)]">
          Tell me what you&apos;re building — I usually reply within the hour, every day of the week.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <WhatsAppInlineButton label="Message on WhatsApp" source="contact_section" />
          <a
            href={`mailto:${settings.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-line)] px-7 py-3.5 text-sm font-semibold transition-colors duration-300 hover:bg-white/5"
          >
            {settings.email}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="section-pad relative border-t border-[color:var(--color-line)] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 text-sm text-[color:var(--color-porcelain-dim)] sm:flex-row">
        <p>
          © {new Date().getFullYear()} {settings.name}. Built in {settings.location}.
        </p>
        <div className="flex items-center gap-6">
          {settings.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-[color:var(--color-porcelain)]"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
