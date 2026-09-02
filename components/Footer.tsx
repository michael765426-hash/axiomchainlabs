import Link from "next/link";
import { company, navLinks } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-white/[0.06] bg-ink-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="text-sm font-semibold tracking-tight text-white">{company.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-silver-muted">
            Non-custodial payment infrastructure for enterprises that refuse to hold client keys.
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-silver-faint">Navigate</p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-silver-muted hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-silver-faint">Headquarters</p>
          <address className="mt-4 not-italic text-sm leading-relaxed text-silver-muted">
            {company.legalName}
            <br />
            {company.hq.line1}
            <br />
            {company.hq.line2}
            <br />
            {company.hq.country}
          </address>
          <p className="mt-3 text-xs text-silver-faint">Remote-first · Technical hub in {company.hq.city}</p>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-silver-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p>Physical address: {company.hq.line1}, {company.hq.line2}</p>
        </div>
      </div>
    </footer>
  );
}
