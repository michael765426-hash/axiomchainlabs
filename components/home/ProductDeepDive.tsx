import { SectionHeading } from "@/components/ui";

const pillars = [
  {
    code: "01",
    title: "ERC-4337 smart wallets",
    body: "Every PayZero Card is backed by an account-abstracted wallet. Users retain cryptographic control; paymasters sponsor gas; bundlers submit UserOperations without exposing a seed phrase at the point of sale.",
  },
  {
    code: "02",
    title: "Session keys",
    body: "Scoped, time-boxed, and merchant-limited session keys authorize automated spending. Compromise a card credential and the wallet still holds the master key — revoke, rotate, continue.",
  },
  {
    code: "03",
    title: "<2s liquidation engine",
    body: "On authorization we convert supported assets to settlement currency through a dedicated crypto-to-fiat engine, then push funds onto instant banking rails. Retail latency, institutional settlement.",
  },
];

export function ProductDeepDive() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Flagship product"
          title="PayZero Card architecture"
          description="A non-custodial spend primitive: smart accounts at the edge, tightly scoped session keys for the card, and a liquidation path that meets card-network timeouts."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.code} className="surface-card p-6">
              <p className="font-mono text-xs text-cyan">{pillar.code}</p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver-muted">{pillar.body}</p>
            </article>
          ))}
        </div>
        <div className="surface-card mt-4 overflow-hidden p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-glow">
            Authorization path
          </p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-4">
            {[
              "Card tap / PAN auth",
              "Session-key UserOp",
              "On-chain AA validation",
              "Fiat rail settlement",
            ].map((step, i) => (
              <li key={step} className="relative">
                <span className="font-mono text-xs text-silver-faint">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-sm font-medium text-white">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
