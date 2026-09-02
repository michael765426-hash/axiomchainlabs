import { company } from "@/lib/site";

type MapProps = {
  className?: string;
};

export function Map({ className = "" }: MapProps) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(company.hq.mapsQuery)}&z=16&output=embed`;

  return (
    <div className={className}>
      <div className="neon-frame overflow-hidden bg-ink-950 p-1">
        <iframe
          title={`${company.name} headquarters — ${company.hq.city}`}
          src={src}
          className="h-[340px] w-full rounded-xl border-0 grayscale contrast-125 invert-[0.92] hue-rotate-180 sm:h-[420px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="mt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">Corporate headquarters</p>
        <p className="mt-2 text-lg font-medium tracking-tight text-white">{company.hq.city}</p>
        <address className="mt-1 not-italic text-sm leading-relaxed text-silver-muted">
          {company.legalName}
          <br />
          {company.hq.line1}
          <br />
          {company.hq.line2}
        </address>
      </div>
    </div>
  );
}
