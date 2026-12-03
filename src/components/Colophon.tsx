import { TLink } from "@/components/transition/TLink";
import { rooms, spaces } from "@/content/rooms";
import { site } from "@/content/site";

/** Footer: deep navy, a giant wordmark, and every way around the site. */
export function Colophon({ tone }: { tone?: "plaster" | "night" }) {
  void tone; // one footer style everywhere now
  return (
    <footer className="studio-night relative overflow-hidden text-night-ink">
      <div className="shell grid gap-10 pb-6 pt-[var(--s-9)] md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="headline max-w-[18ch] text-[length:clamp(1.6rem,2.6vw,2.4rem)]">{site.tagline}</p>
          <TLink href="/contact" className="pill mt-6 inline-flex bg-ultra px-6 py-3.5 text-[0.98rem] font-semibold text-white transition hover:bg-white hover:text-ink">
            Say hi →
          </TLink>
        </div>
        <nav aria-label="Projects">
          <p className="mb-3 text-[0.85rem] font-medium text-night-ink/50">Projects</p>
          <ul className="space-y-2">
            {rooms.map((r) => (
              <li key={r.id}>
                <TLink href={r.href} className="text-[0.98rem] transition hover:text-[#4ade80]">
                  {r.name}
                </TLink>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Pages">
          <p className="mb-3 text-[0.85rem] font-medium text-night-ink/50">Pages</p>
          <ul className="space-y-2">
            {spaces.map((s) => (
              <li key={s.href}>
                <TLink href={s.href} className="text-[0.98rem] transition hover:text-[#4ade80]">
                  {s.name}
                </TLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-[0.85rem] font-medium text-night-ink/50">Socials</p>
          <ul className="space-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[0.98rem] transition hover:text-[#4ade80]">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p aria-hidden className="headline select-none whitespace-nowrap px-2 text-center text-[length:clamp(4rem,19vw,24rem)] leading-[0.8] text-white/[0.06]" style={{ fontWeight: 900, letterSpacing: "-0.07em" }}>
        {site.designer.toUpperCase()}
      </p>
      <div className="shell flex flex-col gap-2 border-t border-white/10 py-5 text-[0.82rem] text-night-ink/50 md:flex-row md:justify-between">
        <p className="max-w-[80ch]">
          Every project on this site is an independent concept. Brand-inspired campaigns are not official commissions and imply no endorsement. All images are made in code.
        </p>
        <p className="shrink-0">© 2026 {site.designer}</p>
      </div>
    </footer>
  );
}
