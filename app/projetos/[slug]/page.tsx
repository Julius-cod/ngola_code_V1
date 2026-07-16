import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, ImageOff } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { TechBadge } from "@/components/ui/tech-badge";
import { CTA } from "@/components/sections/cta";
import { getProjectBySlug, getProjects } from "@/lib/queries/projects";
import { formatDate } from "@/lib/utils";

interface ProjectPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    return { title: "Projeto não encontrado" };
  }

  return {
    title: project.name,
    description: project.description,
  };
}

export const revalidate = 0;

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="pb-16 pt-28 sm:pt-32">
        <Container>
          <Link
            href="/projetos"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar aos projetos
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ink-100 shadow-soft dark:bg-ink-800 dark:shadow-soft-dark">
              {project.image_url ? (
                <Image
                  src={project.image_url}
                  alt={project.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-ink-300 dark:text-ink-700">
                  <ImageOff className="h-10 w-10" />
                </div>
              )}
            </div>

            <div>
              <span className="eyebrow">
                Publicado em {formatDate(project.created_at)}
              </span>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-950 dark:text-white sm:text-4xl">
                {project.name}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-ink-500 dark:text-ink-400">
                {project.description}
              </p>

              {project.technologies.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-400 dark:text-ink-500">
                    Tecnologias utilizadas
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {project.project_url && (
                  <Button href={project.project_url} target="_blank" rel="noopener noreferrer">
                    Visitar projeto
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                )}
                {project.github_url && (
                  <Button
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                  >
                    <Github className="h-4 w-4" />
                    Ver no GitHub
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
