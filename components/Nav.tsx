"use client";

import { settings } from "@/lib/settings";
import { WhatsAppInlineButton } from "@/components/WhatsAppButton";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center pt-4">
      <nav className="glass section-pad flex w-[min(1100px,92vw)] items-center justify-between rounded-full px-5 py-2.5 md:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--color-accent-soft)] text-xs font-semibold text-[color:var(--color-accent)]">
            {settings.avatarInitials}
          </span>
          <span className="font-display text-sm font-medium tracking-tight">
            {settings.name}
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-[color:var(--color-porcelain-dim)] transition-colors duration-200 hover:text-[color:var(--color-porcelain)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <WhatsAppInlineButton
          label="WhatsApp"
          source="nav"
          className="!px-4 !py-2 text-xs md:!px-5 md:!py-2.5 md:text-sm"
        />
      </nav>
    </header>
  );
}
