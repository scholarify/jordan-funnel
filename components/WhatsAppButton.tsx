"use client";

import { settings } from "@/lib/settings";
import { track } from "@/lib/track";

function buildWaLink() {
  const text = encodeURIComponent(settings.whatsapp.defaultMessage);
  return `https://wa.me/${settings.whatsapp.number}?text=${text}`;
}

export function WhatsAppInlineButton({
  label = "Message me on WhatsApp",
  source = "inline",
  className = "",
}: {
  label?: string;
  source?: string;
  className?: string;
}) {
  const handleClick = () => {
    track("Contact", { method: `whatsapp_${source}`, phone: settings.whatsapp.number });
  };

  return (
    <a
      href={buildWaLink()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`pulse group inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-[#08290f] transition-all duration-300 ease-out hover:brightness-105 active:scale-95 ${className}`}
    >
      <WhatsAppIcon />
      {label}
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38c1.45.79 3.08 1.21 4.78 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0012.04 2zm0 18.14h-.01c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 01-1.26-4.36c0-4.53 3.69-8.22 8.22-8.22 2.19 0 4.26.86 5.81 2.41a8.15 8.15 0 012.4 5.81c0 4.53-3.69 8.23-8.12 8.23zm4.5-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.14-.01-.31-.01-.48-.01a.92.92 0 00-.67.31c-.23.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.58.12.17 1.75 2.67 4.25 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.17-.48-.29z" />
    </svg>
  );
}
