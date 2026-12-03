import type { Metadata } from "next";
import { Colophon } from "@/components/Colophon";
import { Pegboard } from "@/components/services/Pegboard";
import { TLink } from "@/components/transition/TLink";

export const metadata: Metadata = {
  title: "Services",
  description: "Services: graphic design, motion graphics, brand identity, creative advertising, digital experiences, video editing and art direction.",
  alternates: { canonical: "/services" },
};

const STEPS = [
  ["01", "Walk around it", "A short brief and a long conversation. We look at the problem from every side before deciding anything."],
  ["02", "Find the idea", "One sentence that makes the project obvious. Every later decision is checked against it."],
  ["03", "Build the object", "Design, motion and code in the same room, so the idea survives contact with production."],
  ["04", "Hand it over", "Files, systems and guidelines your team can keep using without me."],
];

export default function Services() {
  return (
    <>
      <div className="studio">
        <header className="shell grid-12 items-end gap-y-6 pb-[var(--s-8)] pt-[120px]">
          <div className="col-span-12 md:col-span-7">
            <p className="label text-graphite">What I can do for you</p>
            <h1 className="headline mt-3 text-[length:clamp(3.2rem,10vw,10rem)]" style={{ ["--wdth" as string]: 92 }}>
              Services
            </h1>
          </div>
          <p className="col-span-12 max-w-[44ch] text-graphite md:col-span-5">
            Seven things I&rsquo;m good at. Hover or tap a tool to see what it covers, what you get, and where it shows up in my work.</p>
        </header>
        <div className="shell pb-[var(--s-10)]">
          <Pegboard />
        </div>
      </div>

      <section aria-labelledby="process-title" className="bg-plaster">
        <div className="shell grid-12 gap-y-8 py-[var(--s-10)]">
          <h2 id="process-title" className="headline col-span-12 text-[length:var(--step-4)] md:col-span-4" style={{ ["--wdth" as string]: 110 }}>
            How a project runs
          </h2>
          <ol className="col-span-12 grid gap-px bg-ink/30 sm:grid-cols-2 md:col-span-8">
            {STEPS.map(([n, k, v]) => (
              <li key={n} className="bg-plaster p-5">
                <p className="label text-ultra">{n}</p>
                <p className="headline mt-2 text-[length:var(--step-2)]" style={{ ["--wdth" as string]: 120 }}>{k}</p>
                <p className="mt-2 text-graphite">{v}</p>
              </li>
            ))}
          </ol>
          <div className="col-span-12 flex flex-wrap items-center gap-4 border-t border-ink pt-6 md:col-start-5 md:col-span-8">
            <TLink href="/contact" className="pill bg-ultra px-6 py-3.5 text-[0.98rem] font-semibold text-white transition hover:bg-ink">Start a project →</TLink>
            <TLink href="/work" className="label underline decoration-1 underline-offset-4 hover:text-ultra">See the work first</TLink>
          </div>
        </div>
      </section>
      <Colophon />
    </>
  );
}
