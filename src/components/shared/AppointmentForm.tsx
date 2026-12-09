"use client";

import { useState, type FormEvent } from "react";
import { buildWhatsAppUrl } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/shared/Icons";

export function AppointmentForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedTime = preferredTime.trim();

    if (!trimmedName) {
      setError("Please enter your full name.");
      setSubmittedUrl(null);
      return;
    }
    if (!trimmedPhone || trimmedPhone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      setSubmittedUrl(null);
      return;
    }

    setError(null);

    const messageLines = [
      "Hello Bloom Dental Multi-Speciality Clinic,",
      "I would like to request an appointment:",
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Preferred Time: ${trimmedTime || "Flexible / Please suggest a slot"}`,
    ];

    const url = buildWhatsAppUrl(messageLines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8"
    >
      <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
        Request an Appointment
      </h3>
      <p className="mt-1.5 text-sm text-ink-muted">
        Share your details below to send a quick appointment enquiry directly on
        WhatsApp.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="patient-name"
            className="block text-sm font-medium text-ink"
          >
            Your Name <span className="text-sage-dark">*</span>
          </label>
          <input
            id="patient-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Rahul Sharma"
            className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-line bg-ivory/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-sage focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>

        <div>
          <label
            htmlFor="patient-phone"
            className="block text-sm font-medium text-ink"
          >
            Phone Number <span className="text-sage-dark">*</span>
          </label>
          <input
            id="patient-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g., +91 98320 XXXXX"
            className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-line bg-ivory/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-sage focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>

        <div>
          <label
            htmlFor="preferred-time"
            className="block text-sm font-medium text-ink"
          >
            Preferred Time
          </label>
          <input
            id="preferred-time"
            name="preferredTime"
            type="text"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            placeholder="e.g., Tomorrow morning / Evening around 5 PM"
            className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-line bg-ivory/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-sage focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
        >
          {error}
        </p>
      )}

      {submittedUrl && !error && (
        <div
          role="status"
          className="mt-4 rounded-xl border border-sage/30 bg-sage-tint/70 px-4 py-3 text-xs font-medium text-sage-dark"
        >
          <p>
            Your WhatsApp enquiry is ready. If WhatsApp did not open
            automatically, tap the link below:
          </p>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-sage-dark underline underline-offset-4 hover:text-ink"
          >
            Open WhatsApp Message &rarr;
          </a>
        </div>
      )}

      <button
        type="submit"
        className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Send Enquiry via WhatsApp
      </button>
    </form>
  );
}
