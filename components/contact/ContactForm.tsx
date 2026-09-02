"use client";

import { FormEvent, useState } from "react";

const partnershipTypes = [
  "Card issuing / BIN sponsorship",
  "Treasury & payroll spend",
  "Wallet / AA infrastructure",
  "Acquiring / banking rails",
  "Other enterprise partnership",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="surface-card flex h-full flex-col justify-center p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">Received</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">We&apos;ll be in touch.</h2>
        <p className="mt-3 text-sm leading-relaxed text-silver-muted">
          A partnerships engineer will review your brief. For regulated programs we typically
          respond within two business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="surface-card p-6 sm:p-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">B2B partnerships</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Talk to PayZero</h2>
      <p className="mt-2 text-sm text-silver-muted">
        Built for fintech startups and enterprise issuers evaluating non-custodial card rails.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label className="label-field" htmlFor="name">
            Full name
          </label>
          <input id="name" name="name" required autoComplete="name" className="input-field" />
        </div>
        <div>
          <label className="label-field" htmlFor="email">
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="input-field"
          />
        </div>
        <div>
          <label className="label-field" htmlFor="company">
            Company
          </label>
          <input id="company" name="company" required autoComplete="organization" className="input-field" />
        </div>
        <div>
          <label className="label-field" htmlFor="role">
            Role
          </label>
          <input id="role" name="role" required className="input-field" placeholder="Head of Product" />
        </div>
        <div className="sm:col-span-2">
          <label className="label-field" htmlFor="type">
            Partnership type
          </label>
          <select id="type" name="type" required className="input-field appearance-none">
            <option value="" className="bg-ink-900">
              Select a track
            </option>
            {partnershipTypes.map((type) => (
              <option key={type} value={type} className="bg-ink-900">
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label-field" htmlFor="message">
            Brief
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="input-field resize-y"
            placeholder="Volumes, corridors, custody constraints, target launch."
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-cyan py-2.5 text-sm font-semibold text-ink-950 shadow-glow hover:bg-cyan-glow sm:w-auto sm:px-8"
      >
        Request intro
      </button>
    </form>
  );
}
