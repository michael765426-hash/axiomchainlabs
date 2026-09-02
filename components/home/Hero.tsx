import Link from "next/link";
import { Eyebrow } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-violet/15 blur-3xl" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Eyebrow>PayZero Card · ERC-4337 · Instant rails</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tighter text-white sm:text-6xl sm:leading-[1.05]">
          PayZero: The Infrastructure for Frictionless Non-Custodial Payments.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-silver-muted">
          We bridge Web3 self-custody with daily retail. Enterprises issue spend that never leaves
          the user&apos;s smart wallet — then settle to fiat in under two seconds on licensed
          banking rails.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="rounded-full bg-cyan px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-glow hover:bg-cyan-glow"
          >
            Request a partnership briefing
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-silver hover:border-white/25 hover:text-white"
          >
            Company &amp; headquarters
          </Link>
        </div>
        <dl className="mt-14 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/[0.06] pt-8">
          {[
            { k: "<2s", v: "Crypto → fiat" },
            { k: "4337", v: "Smart wallets" },
            { k: "0", v: "Key custody" },
          ].map((stat) => (
            <div key={stat.v}>
              <dt className="font-mono text-2xl text-white sm:text-3xl">{stat.k}</dt>
              <dd className="mt-1 text-xs uppercase tracking-[0.16em] text-silver-faint">{stat.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
