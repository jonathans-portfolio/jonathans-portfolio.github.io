import { Hero } from "@/components/hero/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Statement } from "@/components/home/Statement";
import { OrbitGallery } from "@/components/home/OrbitGallery";
import { Colophon } from "@/components/Colophon";
import { TLink } from "@/components/transition/TLink";
import { site } from "@/content/site";

const SERVICES = [
  { k: "Graphic design", v: "Posters, editorial and print that hold a wall and reward a close look." },
  { k: "Motion graphics", v: "Idents, kinetic type and loops, made to move people as well as pixels." },
  { k: "Brand identity", v: "Logos, systems and guidelines that hold up on a phone and on a billboard." },
  { k: "Campaigns", v: "Ideas with a hook, built out across film, OOH and social." },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section aria-label="About in one paragraph" className="shell py-[var(--s-10)]">
        <p className="text-[0.95rem] font-medium text-graphite">Hi, I&rsquo;m {site.designer}</p>
        <Statement
          className="headline mt-4 max-w-[22ch] text-[length:clamp(2rem,4.6vw,4.4rem)] text-ink"
          text={`I'm a multidisciplinary designer. I turn ideas into graphics, brands and motion that look expensive and feel effortless.`}
        />
        <div className="mt-[var(--s-8)] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <div key={s.k} className="brut rounded-[24px] bg-white p-6">
              <p className="text-[0.85rem] font-medium tabular-nums text-ultra">0{i + 1}</p>
              <p className="headline mt-3 text-[1.5rem]">{s.k}</p>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-graphite">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      <SelectedWork />
      <OrbitGallery />

      <section aria-labelledby="cta-title" className="shell py-[var(--s-10)]">
        <div className="studio-night relative overflow-hidden rounded-[36px] px-6 py-[var(--s-10)] text-center text-night-ink sm:px-12">
          <p className="text-[0.95rem] font-medium text-night-ink/60">Got a project?</p>
          <h2 id="cta-title" className="headline mx-auto mt-3 max-w-[14ch] text-[length:clamp(2.6rem,7vw,6.4rem)]">
            Let&rsquo;s make something that wows.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TLink href="/contact" className="pill bg-ultra px-7 py-4 text-[1rem] font-semibold text-white transition hover:bg-white hover:text-ink">
              Start a project →
            </TLink>
            <TLink href="/about" className="pill glass-dark px-7 py-4 text-[1rem] font-semibold transition hover:bg-white/15">
              More about me
            </TLink>
          </div>
        </div>
      </section>

      <Colophon />
    </>
  );
}
