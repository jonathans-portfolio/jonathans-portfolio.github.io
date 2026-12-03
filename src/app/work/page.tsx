import type { Metadata } from "next";
import { Colophon } from "@/components/Colophon";
import { WorkGrid } from "@/components/work/WorkGrid";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "All 29 projects: independent concepts across campaigns, posters, motion, product, identity and interfaces.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <div className="studio min-h-screen">
        <div className="shell pb-[var(--s-10)] pt-[120px]">
          <header className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[0.95rem] font-medium text-ultra">Portfolio</p>
              <h1 className="headline mt-2 text-[length:clamp(3.2rem,9vw,8rem)]">All work</h1>
            </div>
            <p className="max-w-[40ch] text-[1.05rem] text-graphite">
              {projects.length} self-initiated projects across campaigns, posters, motion, product, identity and digital. Pick a category or just scroll.
            </p>
          </header>
          <div className="mt-8">
            <WorkGrid />
          </div>
        </div>
      </div>
      <Colophon />
    </>
  );
}
