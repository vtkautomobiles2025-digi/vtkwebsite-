"use client";

import { useState } from "react";
import { MODELS } from "@/lib/models";
import { SHOWROOMS } from "@/lib/showrooms";
import { SITE } from "@/lib/site";

/** Sales site — service bookings go to the service number, not through this form. */
type Purpose = "Test Drive" | "Price Quote" | "General Enquiry";

/**
 * Enquiry form — composes the enquiry and hands it to WhatsApp.
 * No backend required, which keeps this a fully static deploy.
 * To route to email or a CRM instead, replace `handleSubmit`.
 */
export default function EnquiryForm({
  defaultModel,
  defaultPurpose = "Test Drive",
  compact = false,
  dark = false,
}: {
  defaultModel?: string;
  defaultPurpose?: Purpose;
  compact?: boolean;
  dark?: boolean;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [model, setModel] = useState(defaultModel ?? MODELS[0].name);
  const [showroom, setShowroom] = useState(SHOWROOMS[0].shortName);
  const [purpose, setPurpose] = useState<Purpose>(defaultPurpose);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const target =
    SHOWROOMS.find((s) => s.shortName === showroom)?.whatsapp ?? SITE.whatsapp;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[0-9+\s-]{10,15}$/.test(phone.trim()))
      return setError("Please enter a valid phone number.");
    setError("");

    const lines = [
      `Hi VTK Citroën, I'd like to enquire.`,
      ``,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Interested in: Citroën ${model}`,
      `Enquiry type: ${purpose}`,
      `Preferred showroom: ${showroom}`,
      message.trim() ? `Message: ${message.trim()}` : "",
    ].filter(Boolean);

    window.open(
      `https://wa.me/${target}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  const field = dark
    ? "w-full border border-line-dark bg-ink px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-brand"
    : "w-full border border-line bg-white px-4 py-3.5 text-sm outline-none transition-colors focus:border-ink";
  const label = `mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] ${dark ? "text-white/50" : "text-ink-muted"}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="ef-name" className={label}>
            Your name
          </label>
          <input
            id="ef-name"
            className={field}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label htmlFor="ef-phone" className={label}>
            Mobile number
          </label>
          <input
            id="ef-phone"
            className={field}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile"
            inputMode="tel"
            autoComplete="tel"
            required
          />
        </div>
      </div>

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="ef-model" className={label}>
            Model
          </label>
          <select
            id="ef-model"
            className={field}
            value={model}
            onChange={(e) => setModel(e.target.value)}
          >
            {MODELS.map((m) => (
              <option key={m.slug} value={m.name}>
                Citroën {m.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ef-showroom" className={label}>
            Preferred showroom
          </label>
          <select
            id="ef-showroom"
            className={field}
            value={showroom}
            onChange={(e) => setShowroom(e.target.value)}
          >
            {SHOWROOMS.map((s) => (
              <option key={s.slug} value={s.shortName}>
                {s.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={label}>I am looking for</label>
        <div className="flex flex-wrap gap-2">
          {(["Test Drive", "Price Quote", "General Enquiry"] as Purpose[]).map(
            (p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPurpose(p)}
                className={`border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  purpose === p
                    ? "border-brand bg-brand text-white"
                    : dark
                      ? "border-line-dark bg-transparent text-white/60 hover:border-white/40"
                      : "border-line bg-white text-ink-soft hover:border-ink-muted"
                }`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                {p}
              </button>
            )
          )}
        </div>
      </div>

      <div>
        <label htmlFor="ef-msg" className={label}>
          Anything else? <span className="font-normal normal-case tracking-normal opacity-70">(optional)</span>
        </label>
        <textarea
          id="ef-msg"
          className={`${field} min-h-24 resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Variant, colour, exchange, finance — tell us what matters"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-brand">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-primary w-full">
        Send enquiry on WhatsApp
      </button>
      <p className={`text-center text-xs ${dark ? "text-white/40" : "text-ink-muted"}`}>
        Opens WhatsApp with your details filled in. We usually reply within an hour during
        showroom hours.
      </p>
    </form>
  );
}
