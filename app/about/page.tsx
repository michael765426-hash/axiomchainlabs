import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "PayZero Labs mission, New York headquarters, and the core engineering team.",
};

const team = [
  {
    name: "Amara Chen",
    role: "Lead Blockchain Architect",
    focus: "ERC-4337 account model, paymaster policy, and wallet recovery design.",
    initials: "AC",
  },
  {
    name: "Julian Voss",
    role: "Senior Full-Stack Engineer",
    focus: "Issuer consoles, authorization APIs, and the merchant-facing Next.js surface.",
    initials: "JV",
  },
  {
    name: "Priya Nandakumar",
    role: "Head of Infrastructure",
    focus: "Liquidation engine SLOs, banking-rail connectivity, and production hardening.",
    initials: "PN",
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="About PayZero Labs"
          title="Eliminate custody risk. Keep real-world spend."
          description="PayZero exists so enterprises can put crypto to work at the register without becoming a custodian. Self-custody stays with the user; utility lives in the card."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <div className="surface-card p-7 lg:col-span-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">Corporate narrative</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-silver-muted">
              <p>
                Payment products in Web3 have historically forced a false choice: either the
                platform holds the keys, or the asset never leaves the chain. PayZero rejects that
                trade-off. Our mission is to eliminate payment custody risk while maximizing
                real-world financial utility — retail, travel, payroll, and treasury spend that
                settles like a card and remains non-custodial like a wallet.
              </p>
              <p>
                The PayZero Card sits on ERC-4337 smart accounts. Session keys bound to merchant
                categories and velocity limits authorize the network. Behind the authorization, our
                liquidation engine converts and pushes funds onto instant banking rails so acquirers
                see conventional settlement, not a science experiment.
              </p>
              <p>
                Institutional counterparties need a door they can walk through. PayZero Labs is
                remote-first, with our primary physical corporate headquarters in {company.hq.city}
                — {company.hq.line1}, {company.hq.line2}. Legal, banking, and executive operations
                run from that office; engineering is distributed globally against that hub.
              </p>
            </div>
          </div>
          <aside className="surface-card p-7 lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">Headquarters</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">{company.hq.city}</p>
            <address className="mt-3 not-italic text-sm leading-relaxed text-silver-muted">
              {company.legalName}
              <br />
              {company.hq.line1}
              <br />
              {company.hq.line2}
              <br />
              {company.hq.country}
            </address>
            <p className="mt-6 text-xs leading-relaxed text-silver-faint">
              Registered operating office for banking, compliance, and in-person institutional
              meetings. Engineering remains remote-first.
            </p>
          </aside>
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow="PayZero Labs"
            title="Core team"
            description="The people designing the account layer, the product surface, and the rails that have to hold at card-network latency."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <li key={member.name} className="surface-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan/30 bg-cyan/10 font-mono text-sm text-cyan">
                  {member.initials}
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">{member.name}</h3>
                <p className="mt-1 text-sm text-cyan">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-silver-muted">{member.focus}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}
