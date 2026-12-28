import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { getProject, projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const description = project.summary.vi;
  const image = project.screenshots?.[0]
    ? { url: project.screenshots[0].src, width: project.screenshots[0].width, height: project.screenshots[0].height, alt: project.screenshots[0].alt.vi }
    : { url: "/images/og.png", width: 1200, height: 630, alt: "KhoaVerse, portfolio của Đăng Khoa" };
  return {
    title: project.name,
    description,
    alternates: siteUrl ? { canonical: `/projects/${project.slug}` } : undefined,
    openGraph: { type: "article", siteName: "KhoaVerse", locale: "vi_VN", title: project.name, description, images: [image] },
    twitter: { card: "summary_large_image", title: project.name, description, images: [image.url] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
