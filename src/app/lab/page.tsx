import type { Metadata } from "next";
import { Colophon } from "@/components/Colophon";
import { LabBench } from "@/components/lab/LabBench";

export const metadata: Metadata = {
  title: "Lab",
  description: "The experimental lab: visual experiments, unfinished concepts, interactive studies and 3D sketches.",
  alternates: { canonical: "/lab" },
};

export default function Lab() {
  return (
    <>
      <div className="relative min-h-screen bg-night text-night-ink grain">
        <header className="shell relative grid-12 items-end gap-y-6 pb-[var(--s-8)] pt-[120px]">
          <div className="col-span-12 md:col-span-8">
            <p className="label text-night-ink/60">Lab</p>
            <h1 className="headline mt-3 text-[length:clamp(3.2rem,10vw,10rem)]" style={{ ["--wdth" as string]: 60 }}>
              After hours
            </h1>
          </div>
          <p className="col-span-12 max-w-[44ch] text-night-ink/70 md:col-span-4">
            Where I mess around after hours. Sketches, half-ideas and things that don&rsquo;t have a brief yet. Everything here is live, so touch it. Some of it is unfinished on purpose.
          </p>
        </header>
        <div className="shell relative pb-[var(--s-10)]">
          <LabBench />
        </div>
      </div>
      <Colophon tone="night" />
    </>
  );
}
