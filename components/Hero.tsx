"use client"
import { settings } from "@/lib/settings";

export default function Hero() {
  return (
    <div className="relative flex h-full flex-col justify-center">
      <div
        className="reveal mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--color-line)] px-4 py-1.5 text-xs text-[color:var(--color-porcelain-dim)]"
        style={{ animationDelay: "0s" }}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--color-accent)] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--color-accent)]" />
        </span>
        Available for new projects · {settings.location}
      </div>

      <h1
        className="reveal max-w-[15ch] text-[clamp(2.2rem,4.6vw,3.6rem)] font-medium leading-[1.05] tracking-tight"
        style={{ animationDelay: "0.08s" }}
      >
        {settings.tagline}
      </h1>

      <p
        className="reveal mt-6 max-w-[42ch] text-[clamp(0.95rem,1.2vw,1.1rem)] text-[color:var(--color-porcelain-dim)]"
        style={{ animationDelay: "0.18s" }}
      >
        {settings.subTagline}
      </p>

      {/* Price — the one thing on this screen with a border, a fill, and its
          own entrance, so it reads as the answer to "how much" before the
          eye even reaches the form. */}
      <div
        className="reveal price-pop mt-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-[color:var(--color-accent)]/40 bg-[color:var(--color-accent-soft)] py-2 pl-3 pr-4"
        style={{ animationDelay: "0.28s" }}
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[color:var(--color-accent)] text-[10px] font-bold text-[#150d02]">
          ƒ
        </span>
        <span className="text-sm text-[color:var(--color-porcelain-dim)]">
          Projects from{" "}
          <span className="font-display font-semibold text-[color:var(--color-porcelain)]">
            {settings.startingPrice}
          </span>
        </span>
      </div>

      <div
        className="reveal mt-9 flex items-center gap-6 border-t border-[color:var(--color-line)] pt-7"
        style={{ animationDelay: "0.36s" }}
      >
        {settings.stats.slice(0, 3).map((s, i) => (
          <div key={s.label} className="stat-count" style={{ animationDelay: `${0.4 + i * 0.06}s` }}>
            <div className="font-display text-xl font-medium sm:text-2xl">{s.value}</div>
            <div className="mt-0.5 text-xs text-[color:var(--color-porcelain-dim)]">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .price-pop {
          animation: revealFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) both,
            priceGlow 0.6s ease-out both;
          animation-delay: 0.28s;
        }
        @keyframes priceGlow {
          0% {
            box-shadow: 0 0 0 0 rgba(217, 119, 87, 0);
          }
          40% {
            box-shadow: 0 0 0 6px rgba(217, 119, 87, 0.12);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(217, 119, 87, 0);
          }
        }
        .stat-count {
          animation: revealFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes revealFade {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .price-pop,
          .stat-count {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}