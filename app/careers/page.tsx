import type { Metadata } from "next";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Remote-first roles at PayZero Labs. Sync with our New York technical hub.",
};

const openings = [
  {
    title: "Senior Solidity Engineer (Account Abstraction Focus)",
    location: "Remote / Global",
    team: "Protocol",
    summary:
      "Own the ERC-4337 wallet, paymaster, and session-key contracts that sit under every PayZero Card authorization.",
    stack: ["Solidity", "ERC-4337", "Foundry", "Account abstraction"],
  },
  {
    title: "Full-Stack Web3 Developer (Next.js/TS)",
    location: "Remote / Global",
    team: "Platform",
    summary:
      "Ship issuer consoles, partner APIs, and the public surface in Next.js and TypeScript, wired to our bundler and rails.",
    stack: ["Next.js", "TypeScript", "viem", "Tailwind"],
  },
];

export default function CareersPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Careers"
          title="Build the card layer for self-custody."
          description="PayZero Labs is remote-first. You can join from anywhere and still sit on the same cadence as the engineers who run production next to our New York hub."
        />

        <div className="surface-card mt-12 grid gap-8 p-7 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-white">Culture</h2>
            <p className="mt-4 text-sm leading-relaxed text-silver-muted">
              We hire globally and operate asynchronously by default. Design docs, on-call, and
              incident review live in writing. Time zones are a feature: liquidation and rails do
              not sleep, and neither does a follow-the-sun protocol team.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-silver-muted">
              Remote talent syncs with our main technical hub in {company.hq.city} (
              {company.hq.line1}) through a single weekly overlapping window, plus optional
              on-site weeks for architecture lock-ins. No requirement to relocate. No
              second-class remote track.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-silver-muted">
            {[
              "Remote-first workspace, global hiring",
              `Technical hub: ${company.hq.city}`,
              "Written RFCs before merge-critical protocol changes",
              "On-call that respects local night unless you opt in",
            ].map((item) => (
              <li key={item} className="flex gap-3 border-b border-white/[0.06] pb-3 last:border-0">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight text-white">Active openings</h2>
          <ul className="mt-8 grid gap-4">
            {openings.map((job) => (
              <li key={job.title} className="surface-card p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-silver-faint">
                      {job.team}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">{job.title}</h3>
                  </div>
                  <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs text-cyan">
                    {job.location}
                  </span>
                </div>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-silver-muted">{job.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-silver-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex text-sm font-medium text-cyan hover:text-cyan-glow"
                >
                  Apply via partnerships desk →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}
