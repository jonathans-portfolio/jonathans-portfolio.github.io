import type { Metadata } from "next";
import { PosterHall } from "@/components/posters/PosterHall";
import { Colophon } from "@/components/Colophon";
import { Align } from "@/components/motion/Align";
import { posters } from "@/content/projects";

export const metadata: Metadata = {
  title: "Poster Hall",
  description: "Eleven original posters, hung salon-style. Every poster is an independent conceptual project.",
  alternates: { canonical: "/posters" },
};

export default function PosterHallPage() {
  return (
    <>
      <div className="relative bg-plaster">
        <div className="shell pt-[110px]">
          <header className="grid-12 items-end gap-y-6 pb-[var(--s-9)]">
            <div className="col-span-12 md:col-span-8">
              <p className="label text-graphite">Room 02 · {posters.length} works · salon hang</p>
              <Align as="h1" className="headline mt-3 text-[length:clamp(3.4rem,11vw,11rem)]" wdthFrom={50} wdthTo={112}>
                Poster Hall
              </Align>
            </div>
            <p className="col-span-12 max-w-[42ch] text-graphite md:col-span-4">
              Eleven posters hung the old way, at different sizes and heights and never quite straight. Look at one and it straightens. Open it to read its plate: brief, type and the thinking behind it.
            </p>
          </header>
          <PosterHall />
          <div className="h-[var(--s-11)]" />
        </div>
      </div>
      <Colophon />
    </>
  );
}
