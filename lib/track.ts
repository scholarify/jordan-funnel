"use client";

import { fbTrack } from "@/lib/fbpixel";

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

function setCookie(name: string, value: string, days: number) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
}

// Meta's fbc cookie is only set if the Pixel base script sees the page load
// with a `fbclid` URL param. If someone's ad-blocker or first-party cookie
// settings block that, we can still reconstruct the correct fbc format
// ourselves from the URL param directly.
function getOrBuildFbc(): string | undefined {
  const existing = getCookie("_fbc");
  if (existing) return existing;

  if (typeof window === "undefined") return undefined;
  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  if (!fbclid) return undefined;

  // Format Meta expects: fb.{subdomain_index}.{creation_time}.{fbclid}
  const fbc = `fb.1.${Date.now()}.${fbclid}`;
  setCookie("_fbc", fbc, 90);
  return fbc;
}

// A stable per-visitor id, independent of contact info, that helps Meta
// correlate multiple events (PageView, Lead, etc.) to the same person even
// before we know their email/phone.
function getOrCreateExternalId(): string {
  const existing = getCookie("_ext_id");
  if (existing) return existing;

  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  setCookie("_ext_id", id, 365);
  return id;
}

function splitName(fullName?: string): { firstName?: string; lastName?: string } {
  if (!fullName) return {};
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return { firstName: parts[0] };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

export function track(
  eventName: "PageView" | "ViewContent" | "Contact" | "Lead" | "InitiateCheckout",
  params?: Record<string, unknown> & {
    phone?: string;
    email?: string;
    name?: string;
    projectType?: string;
  }
) {
  const eventId = `${eventName}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  fbTrack(eventName, { ...params, eventID: eventId });

  const { firstName, lastName } = splitName(params?.name);
  const externalId = getOrCreateExternalId();

  fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      eventName,
      eventId,
      eventSourceUrl: typeof window !== "undefined" ? window.location.href : "",
      phone: params?.phone,
      email: params?.email,
      name: params?.name,
      firstName,
      lastName,
      projectType: params?.projectType,
      fbc: getOrBuildFbc(),
      fbp: getCookie("_fbp"),
      externalId,
      // Static site-level location signal — soft match value, since it's not
      // per-user confirmed, but still contributes for a Cameroon-based
      // audience where precise geo data is often sparse.
      country: "cm",
    }),
    keepalive: true,
  }).catch(() => {});
}