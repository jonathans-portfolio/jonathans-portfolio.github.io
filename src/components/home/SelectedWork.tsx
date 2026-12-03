import { TLink } from "@/components/transition/TLink";
import { ProjectGlyph } from "@/components/art/ProjectGlyph";
import { bySlug, projects } from "@/content/projects";
import { roomById } from "@/content/rooms";

// graphic design and motion first: that is the work Jonathan does
const FEATURED = ["seven-hills-one-stride", "liquid-signal", "the-last-ferry", "elgon-altitude", "specimen-in-motion", "boda-grand-prix"];

/** Selected work: big, rounded showcase cards on a deep navy studio backdrop. */
export function SelectedWork() {
  return (
    <section aria-labelledby="work-title-home" className="studio-night relative overflow-hidden py-[var(--s-10)] text-night-ink">
      <div className="shell">
        <div className="mb-[var(--s-8)] flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[0.95rem] font-medium text-night-ink/60">Selected work</p>
            <h2 id="work-title-home" className="headline mt-2 text-[length:clamp(2.6rem,6vw,5.6rem)]">
              Things I&rsquo;ve made
            </h2>
          </div>
          <TLink href="/work" className="pill glass-dark px-5 py-3 text-[0.95rem] font-semibold transition hover:bg-white/15">
            View all {projects.length} projects →
          </TLink>
        </div>

        <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          {FEATURED.map((slug, i) => {
            const p = bySlug(slug)!;
            const r = roomById(p.room);
            return (
              <li key={slug} className="rise" style={{ animationDelay: `${i * 60}ms` }}>
                  <TLink href={p.room === "02" ? `/posters#${slug}` : `/work/${slug}`} className="group block">
                    <div
                      className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[28px] ring-1 ring-white/10"
                      style={{ background: `radial-gradient(70% 70% at 50% 35%, ${p.palette[1]}55 0%, transparent 70%), linear-gradient(160deg, ${p.palette[0]} 0%, #05060c 100%)` }}
                    >
                      <div className="w-[58%] overflow-hidden rounded-[22px] shadow-[0_40px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/15 transition-transform duration-700 ease-[var(--ease-settle)] group-hover:-translate-y-2 group-hover:scale-[1.04]">
                        <ProjectGlyph slug={slug} className="block aspect-square w-full" />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" aria-hidden />
                      <span className="pill glass-dark absolute left-4 top-4 px-3 py-1.5 text-[0.8rem] font-medium">{r.name}</span>
                      <span aria-hidden className="pill absolute bottom-4 right-4 grid h-12 w-12 place-items-center bg-white text-ink transition-transform duration-500 group-hover:rotate-[-45deg] group-hover:bg-ultra group-hover:text-white">
                        →
                      </span>
                    </div>
                    <div className="mt-5 px-1">
                      <h3 className="headline text-[length:clamp(1.6rem,2.6vw,2.4rem)] transition-colors group-hover:text-[#4ade80]">{p.title}</h3>
                      <p className="mt-1.5 text-[0.95rem] text-night-ink/60">{p.kind}</p>
                    </div>
                  </TLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
