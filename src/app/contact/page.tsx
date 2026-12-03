import type { Metadata } from "next";
import { Colophon } from "@/components/Colophon";
import { VisitorsBook } from "@/components/contact/VisitorsBook";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.designer}: tell me about your campaign, identity, motion, product or interface project.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <div className="studio">
        <div className="shell pb-[var(--s-10)] pt-[120px]">
          <header className="grid-12 items-end gap-y-6 pb-[var(--s-8)]">
            <div className="col-span-12 md:col-span-8">
              <p className="text-[0.95rem] font-medium text-ultra">Contact</p>
              <h1 className="headline mt-3 text-[length:clamp(3rem,8vw,7.5rem)]">Let&rsquo;s work together.</h1>
            </div>
            <div className="col-span-12 space-y-3 md:col-span-4">
              <p className="text-[1.05rem] text-graphite">Tell me what you&rsquo;re building, or what you wish existed. One sentence is enough to start; I&rsquo;ll take it from there.</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="label underline decoration-1 underline-offset-4 hover:text-ultra">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </header>
          <VisitorsBook />
        </div>
      </div>
      <Colophon />
    </>
  );
}
