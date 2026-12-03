import type { Metadata } from "next";
import { Colophon } from "@/components/Colophon";
import { TLink } from "@/components/transition/TLink";
import { Monogram } from "@/components/marks/Monogram";
import { ProjectGlyph } from "@/components/art/ProjectGlyph";
import { Statement } from "@/components/home/Statement";
import { bySlug, projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.designer}, a graphic and motion designer, and how the work gets made.`,
  alternates: { canonical: "/about" },
};

const CRAFTS = [
  {
    k: "Graphic design",
    v: "Posters, editorial layouts and campaign art that hold a wall and reward a close look. Type does most of the talking.",
    works: ["tension", "the-last-ferry", "boda-grand-prix"],
  },
  {
    k: "Motion graphics",
    v: "Idents, kinetic type, logo stings and loops. Motion with a reason to move, built to feel good at 60 frames a second.",
    works: ["liquid-signal", "specimen-in-motion", "laterite"],
  },
];

const ALSO = ["Brand identity", "Campaigns", "Art direction", "Video editing", "Poster series", "Kinetic type"];

const PRINCIPLES = [
  ["Start with a brief that sounds wrong", "A running campaign without a shoe. A watch you can see through. The best ideas usually sound slightly off at first."],
  ["Every project is its own world", "No templates. A coffee brand climbs a mountain as you scroll; a ferry network is shown as a ferry route."],
  ["Make it in code", "Contour maps from noise, light trails from a simulated exposure, dust from a flow field. No stock, no photos."],
];

const INTO = ["Street type & hand-painted signs", "Transit maps", "Optical illusions", "Generative art", "Film titles", "Record sleeves", "Night drives", "Moiré"];

export default function About() {
  return (
    <>
      <article>
        {/* intro */}
        <header className="studio">
          <div className="shell grid items-center gap-10 pb-[var(--s-9)] pt-[124px] lg:grid-cols-[1.25fr_1fr]">
            <div className="rise">
              <p className="text-[0.95rem] font-medium text-ultra">About me</p>
              <h1 className="headline mt-3 text-[length:clamp(3.2rem,8.5vw,8rem)]">Hi, I&rsquo;m {site.designer}.</h1>
              <p className="headline mt-4 text-[length:clamp(1.5rem,2.6vw,2.4rem)] text-graphite">Graphic &amp; motion designer.</p>
              <p className="mt-6 max-w-[52ch] text-[1.1rem] leading-relaxed text-ink/80">
                I make posters, campaigns and motion that look expensive and feel effortless. I like ideas you can explain in one sentence and can&rsquo;t stop looking at.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <TLink href="/work" className="pill bg-ink px-6 py-3.5 text-[0.98rem] font-semibold text-white transition hover:bg-ultra">
                  See my work →
                </TLink>
                <TLink href="/contact" className="pill glass px-6 py-3.5 text-[0.98rem] font-semibold transition hover:bg-white">
                  Let&rsquo;s talk
                </TLink>
              </div>
            </div>

            <div className="relative rise" style={{ animationDelay: "200ms" }}>
              <div className="brut grid aspect-square w-full max-w-[460px] place-items-center rounded-[40px] bg-white lg:ml-auto">
                <Monogram size={220} title={null} className="drop-shadow-[0_40px_50px_rgba(21,128,61,0.35)]" />
              </div>
              <div className="glass absolute -bottom-6 left-0 rounded-3xl px-5 py-4 sm:-left-6">
                <p className="headline text-[2.2rem]">{projects.length}</p>
                <p className="text-[0.88rem] text-graphite">projects, all self-initiated</p>
              </div>
              <div className="glass absolute -top-4 right-2 rounded-3xl px-5 py-4 sm:-right-4">
                <p className="flex items-center gap-2 text-[0.95rem] font-semibold">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-ultra" /> Open to work
                </p>
                <p className="text-[0.88rem] text-graphite">Freelance &amp; full-time</p>
              </div>
            </div>
          </div>
        </header>

        {/* statement */}
        <section aria-label="In one paragraph" className="shell py-[var(--s-9)]">
          <Statement
            className="headline max-w-[24ch] text-[length:clamp(2rem,4.4vw,4.2rem)]"
            text="I couldn't pick between print and motion, so I do both. A poster should move you even when it's still, and motion should be as considered as a poster."
          />
        </section>

        {/* what I do */}
        <section aria-labelledby="crafts" className="shell pb-[var(--s-9)]">
          <h2 id="crafts" className="headline text-[length:clamp(2.2rem,4.6vw,4rem)]">What I do</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {CRAFTS.map((c) => (
              <div key={c.k} className="brut rounded-[32px] bg-white p-7">
                <p className="headline text-[length:clamp(1.8rem,3vw,2.6rem)]">{c.k}</p>
                <p className="mt-3 max-w-[46ch] text-[1.02rem] leading-relaxed text-graphite">{c.v}</p>
                <ul className="mt-6 grid grid-cols-3 gap-3">
                  {c.works.map((slug) => {
                    const p = bySlug(slug)!;
                    return (
                      <li key={slug}>
                        <TLink href={p.room === "02" ? `/posters#${slug}` : `/work/${slug}`} className="group block">
                          <span className="block overflow-hidden rounded-2xl ring-1 ring-black/5 transition-transform duration-500 group-hover:-translate-y-1">
                            <ProjectGlyph slug={slug} className="block aspect-square w-full" />
                          </span>
                          <span className="mt-2 block truncate text-[0.85rem] font-medium group-hover:text-ultra">{p.title}</span>
                        </TLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Also">
            {ALSO.map((a) => (
              <li key={a} className="pill glass px-4 py-2 text-[0.92rem] font-medium">{a}</li>
            ))}
          </ul>
        </section>

        {/* how I think */}
        <section aria-labelledby="principles" className="studio-night py-[var(--s-10)] text-night-ink">
          <div className="shell">
            <h2 id="principles" className="headline text-[length:clamp(2.2rem,4.6vw,4rem)]">How I think</h2>
            <ol className="mt-8 grid gap-5 md:grid-cols-3">
              {PRINCIPLES.map(([k, v], i) => (
                <li key={k} className="glass-dark rounded-[28px] p-7">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ultra text-[0.95rem] font-semibold text-white">{i + 1}</span>
                  <p className="headline mt-5 text-[1.6rem]">{k}</p>
                  <p className="mt-2 text-[1rem] leading-relaxed text-night-ink/70">{v}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* into */}
        <section aria-labelledby="into" className="shell py-[var(--s-9)]">
          <div className="grid gap-8 md:grid-cols-[1fr_1.6fr] md:items-start">
            <h2 id="into" className="headline text-[length:clamp(2.2rem,4.6vw,4rem)]">Things I&rsquo;m into</h2>
            <ul className="flex flex-wrap gap-2.5">
              {INTO.map((t) => (
                <li key={t} className="brut pill bg-white px-5 py-2.5 text-[1rem] font-medium">{t}</li>
              ))}
            </ul>
          </div>

          <p className="mt-[var(--s-8)] max-w-[70ch] text-[0.98rem] leading-relaxed text-graphite">
            All {projects.length} projects are self-initiated. Some borrow the vibe of big brands for practice, and the logo stings animate my own products plus two unofficial concepts; none of them are commissions, and nothing here claims otherwise. They&rsquo;re what I&rsquo;d make if you let me.
          </p>

          <div className="studio-night mt-[var(--s-8)] flex flex-col items-start justify-between gap-6 rounded-[36px] p-8 text-night-ink sm:p-12 md:flex-row md:items-end">
            <p className="headline max-w-[14ch] text-[length:clamp(2.2rem,5vw,4.6rem)]">Let&rsquo;s work together.</p>
            <TLink href="/contact" className="pill bg-ultra px-7 py-4 text-[1rem] font-semibold text-white transition hover:bg-white hover:text-ink">
              Start a project →
            </TLink>
          </div>
        </section>
      </article>
      <Colophon />
    </>
  );
}
