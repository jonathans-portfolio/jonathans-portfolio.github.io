import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bySlug, worldProjects } from "@/content/projects";
import { CaseDetails, CaseFrame, CaseHeader } from "@/components/project/CaseStudy";
import { ProjectWorld } from "@/components/project/registry";
import { Colophon } from "@/components/Colophon";

export const dynamicParams = false;

export function generateStaticParams() {
  return worldProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: `${p.kind}. ${p.concept}`,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.title, description: p.concept },
  };
}


export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p || p.room === "02") notFound();
  return (
    <>
      <article aria-labelledby="work-title">
        <CaseHeader project={p} />
        <CaseFrame>
          <ProjectWorld slug={p.slug} />
        </CaseFrame>
        <CaseDetails project={p} />
      </article>
      <Colophon />
    </>
  );
}
