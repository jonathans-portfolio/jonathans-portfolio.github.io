import type { Project } from "@/content/projects";
import { accession, neighbours } from "@/content/projects";
import { roomById } from "@/content/rooms";
import { TLink } from "@/components/transition/TLink";
import { ProjectGlyph } from "@/components/art/ProjectGlyph";

/** Case-study header: the studio intro every project page opens with. */
export function CaseHeader({ project }: { project: Project }) {
  const r = roomById(project.room);
  return (
    <header className="studio">
      <div className="shell pb-10 pt-[112px] md:pb-14 md:pt-[128px]">
        <div className="flex flex-wrap items-center gap-2">
          <TLink href="/work" className="pill glass px-4 py-2 text-[0.9rem] font-medium transition hover:bg-white">
            ← All work
          </TLink>
          <TLink href={r.href} className="pill bg-white/70 px-4 py-2 text-[0.9rem] font-medium text-graphite transition hover:bg-white">
            {r.name}
          </TLink>
        </div>
        <div className="mt-8 grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-[0.95rem] font-medium text-ultra">{project.kind}</p>
            <h1 id="work-title" className="headline mt-2 text-[length:clamp(3rem,8.4vw,8rem)]">
              {project.title}
            </h1>
          </div>
          <p className="max-w-[46ch] text-[1.1rem] leading-relaxed text-graphite">{project.concept}</p>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Project details">
          {[
            ["Category", r.name],
            ["Format", project.medium],
            ["Year", String(project.year)],
            ["Type", project.credit?.type ?? (project.inspiredBy ? `Concept inspired by ${project.inspiredBy}` : "Self-initiated concept")],
          ].map(([k, v]) => (
            <li key={k} className="brut rounded-2xl bg-white px-4 py-2.5">
              <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-graphite">{k}</span>
              <span className="block text-[0.95rem] font-medium">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

/** The showcase frame: the live project sits inside a big rounded window. */
export function CaseFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="studio px-2 pb-2 sm:px-4 sm:pb-4">
      <div className="overflow-clip rounded-[28px] shadow-[0_50px_100px_-50px_rgba(11,11,20,0.6)] ring-1 ring-black/5 sm:rounded-[40px]">{children}</div>
    </div>
  );
}

/** "About this project": the full record as clean cards, then the next/previous projects. */
export function CaseDetails({ project }: { project: Project }) {
  const { prev, next } = neighbours(project.slug);
  const rows: [string, string][] = [
    ["The brief", project.brief],
    ["The idea", project.concept],
    ["Visual direction", project.direction],
    ["Imagery", project.imagery],
    ["Typography", project.typography],
    ["Presentation", project.presentation],
    ["Motion", project.motion],
    ["Why it works", project.thinking],
  ];
  return (
    <section aria-labelledby={`about-${project.slug}`} className="studio">
      <div className="shell py-[var(--s-10)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id={`about-${project.slug}`} className="headline text-[length:clamp(2.2rem,4.6vw,4rem)]">
            About this project
          </h2>
          <p className="pill glass px-4 py-2 text-[0.85rem] font-medium">
            {accession(project)} ·{" "}
            {project.credit?.note ?? (project.inspiredBy ? `Independent concept · not affiliated with ${project.inspiredBy}` : "Independent concept · names and data are fictional")}
          </p>
        </div>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map(([k, v], i) => (
            <div key={k} className={`brut rounded-[24px] bg-white p-6 ${i === 0 ? "lg:col-span-2" : ""} ${i === 1 ? "lg:col-span-2" : ""}`}>
              <dt className="text-[0.85rem] font-semibold text-ultra">{k}</dt>
              <dd className="mt-2 text-[1rem] leading-relaxed text-ink/85">{v}</dd>
            </div>
          ))}
        </dl>

        <nav aria-label="More projects" className="mt-[var(--s-9)] grid gap-4 md:grid-cols-2">
          {[
            { p: prev, label: "← Previous project" },
            { p: next, label: "Next project →" },
          ].map(({ p, label }) => (
            <TLink key={label} href={`/work/${p.slug}`} className="group brut flex items-center gap-5 rounded-[28px] bg-white p-4 pr-6">
              <span className="block h-24 w-24 shrink-0 overflow-hidden rounded-[18px] transition-transform duration-500 group-hover:scale-105">
                <ProjectGlyph slug={p.slug} className="h-full w-full" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.85rem] font-medium text-graphite">{label}</span>
                <span className="headline mt-1 block truncate text-[length:clamp(1.4rem,2.4vw,2.2rem)] transition-colors group-hover:text-ultra">{p.title}</span>
              </span>
            </TLink>
          ))}
        </nav>
      </div>
    </section>
  );
}
