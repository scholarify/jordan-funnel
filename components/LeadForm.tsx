"use client";

import { useState, FormEvent } from "react";
import { settings } from "@/lib/settings";
import { track } from "@/lib/track";
import { WhatsAppInlineButton } from "@/components/WhatsAppButton";

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [filledCount, setFilledCount] = useState(0);

  const TOTAL_FIELDS = 4;

  const handleFieldChange = (e: React.ChangeEvent<HTMLFormElement>) => {
    const form = e.currentTarget.form ?? e.currentTarget.closest("form");
    if (!form) return;
    const data = new FormData(form);
    const filled = ["name", "phone", "email", "projectType"].filter((key) =>
      String(data.get(key) || "").trim()
    ).length;
    setFilledCount(filled);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const fullName = String(formData.get("name") || "");
    const phone = String(formData.get("phone") || "");
    const email = String(formData.get("email") || "");
    const projectType = String(formData.get("projectType") || "");

    // Fires the pixel Lead event + relays to Conversions API (with fn/ln,
    // external_id, fbc/fbp, hashed em/ph) and triggers the lead notification
    // email server-side — all handled inside track() + /api/track now.
    track("Lead", {
      content_name: "Contact form",
      content_category: projectType,
      name: fullName,
      phone,
      email,
      projectType,
    });

    // TODO: wire this up to your CRM/webhook of choice, if you want one too.
    await new Promise((r) => setTimeout(r, 500));

    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="reveal glass flex h-full flex-col items-center justify-center gap-5 rounded-3xl p-8 text-center sm:p-10">
        <span className="check-pop flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--color-accent-soft)]">
          <CheckIcon />
        </span>
        <div>
          <h3 className="font-display text-xl font-medium">
            Merci{name ? `, ${name.split(" ")[0]}` : ""}.
          </h3>
          <p className="mt-2 max-w-[32ch] text-sm text-[color:var(--color-porcelain-dim)]">
            Un simple tap sur WhatsApp et on peut discuter de votre projet tout de suite.
          </p>
        </div>
        <WhatsAppInlineButton label="Discuter sur WhatsApp" source="form_success" />
        <style jsx>{`
          .check-pop {
            animation: checkPop 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
          }
          @keyframes checkPop {
            0% {
              opacity: 0;
              transform: scale(0.5);
            }
            70% {
              transform: scale(1.08);
            }
            100% {
              opacity: 1;
              transform: scale(1);
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .check-pop {
              animation: none;
            }
          }
        `}</style>
      </div>
    );
  }

  const isNearDone = filledCount >= TOTAL_FIELDS - 1;

  return (
    <form
      onSubmit={handleSubmit}
      onChange={handleFieldChange}
      className="glass flex h-full flex-col gap-5 rounded-3xl p-8 sm:p-10"
    >
      <div className="field-in" style={{ animationDelay: "0s" }}>
        <h2 className="font-display text-xl font-medium">Parlez-moi de votre projet</h2>
        <p className="mt-1.5 text-sm text-[color:var(--color-porcelain-dim)]">
          30 secondes suffisent. Je vous recontacte sur WhatsApp.
        </p>
      </div>

      {/* Progress dots — quiet signal of momentum, not a full progress bar,
          since this is still a single-screen form. */}
      <div className="field-in flex items-center gap-1.5" style={{ animationDelay: "0.05s" }}>
        {Array.from({ length: TOTAL_FIELDS }).map((_, i) => (
          <span
            key={i}
            className="dot"
            style={{
              background:
                i < filledCount ? "var(--color-accent)" : "var(--color-line)",
            }}
          />
        ))}
      </div>

      <div className="field-in" style={{ animationDelay: "0.1s" }}>
        <Field label="Nom complet">
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ngwa Patience"
            className="field"
          />
        </Field>
      </div>

      <div className="field-in" style={{ animationDelay: "0.16s" }}>
        <Field label="Numéro WhatsApp">
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+237 6XX XXX XXX"
            className="field"
          />
        </Field>
      </div>

      <div className="field-in" style={{ animationDelay: "0.22s" }}>
        <Field label="Email">
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="vous@entreprise.com"
            className="field"
          />
        </Field>
      </div>

      <div className="field-in" style={{ animationDelay: "0.28s" }}>
        <Field label="De quoi avez-vous besoin ?">
          <select name="projectType" required defaultValue="" className="field">
            <option value="" disabled>
              Choisissez une option
            </option>
            <option value="Website">Un site web professionnel</option>
            <option value="Web App">Une application web / tableau de bord</option>
            <option value="E-commerce">Une boutique en ligne</option>
            <option value="Other">Autre chose</option>
          </select>
        </Field>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`cta field-in mt-2 inline-flex items-center justify-center rounded-full bg-[color:var(--color-accent)] px-7 py-3.5 text-sm font-semibold text-[#150d02] transition-all duration-300 ease-out hover:brightness-110 active:scale-95 disabled:opacity-60 ${
          isNearDone ? "cta-ready" : ""
        }`}
        style={{ animationDelay: "0.34s" }}
      >
        {loading ? "Envoi en cours…" : "Continuer vers WhatsApp"}
      </button>

      <p className="text-center text-xs text-[color:var(--color-porcelain-dim)]">
        Aucun spam. Votre numéro sert uniquement à vous répondre au sujet des services de{" "}
        {settings.name.split(" ")[0]}.
      </p>

      <style jsx>{`
        .field {
          width: 100%;
          background: rgba(244, 243, 239, 0.04);
          border: 1px solid var(--color-line);
          border-radius: 14px;
          padding: 0.85rem 1rem;
          font-size: 0.925rem;
          color: var(--color-porcelain);
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }
        .field::placeholder {
          color: rgba(166, 166, 162, 0.6);
        }
        .field:focus {
          outline: none;
          border-color: var(--color-accent);
          background: rgba(244, 243, 239, 0.06);
          box-shadow: 0 0 0 3px rgba(217, 119, 87, 0.12);
        }
        select.field {
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23a6a6a2' stroke-width='2'><path d='M6 9l6 6 6-6' stroke-linecap='round' stroke-linejoin='round'/></svg>");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          padding-right: 2.5rem;
        }
        select.field option {
          background-color: #14161a;
          color: var(--color-porcelain);
        }

        .dot {
          height: 5px;
          width: 5px;
          border-radius: 999px;
          transition: background-color 0.35s ease;
        }

        .field-in {
          animation: fieldIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes fieldIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cta-ready {
          animation: fieldIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both,
            ctaPulse 1.8s ease-in-out infinite;
        }
        @keyframes ctaPulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(217, 119, 87, 0.35);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(217, 119, 87, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .field-in,
          .cta-ready {
            animation: none !important;
          }
        }
      `}</style>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-[color:var(--color-porcelain-dim)]">
        {label}
      </span>
      {children}
    </label>
  );
}

function CheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2.2">
      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}