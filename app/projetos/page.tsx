import type { Metadata } from "next";
import { FolderKanban } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/projects/project-card";
import { CTA } from "@/components/sections/cta";
import { getProjects } from "@/lib/queries/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Conheça os produtos digitais que a NGOLA CODE construiu para empresas de diversos setores.",
};

export const revalidate = 0;

export default async function ProjetosPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHero
        eyebrow="Portefólio"
        title="Projetos que já colocámos no ar."
        description="Cada projeto é construído em parceria com o cliente, do primeiro rascunho ao lançamento em produção."
      />

      <section className="pb-24 sm:pb-28">
        <Container>
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          ) : (
            <div className="surface flex flex-col items-center gap-3 rounded-2xl px-6 py-20 text-center">
              <FolderKanban className="h-8 w-8 text-ink-300 dark:text-ink-700" />
              <p className="text-sm text-ink-500 dark:text-ink-400">
                Ainda não há projetos publicados. Volte em breve.
              </p>
            </div>
          )}
        </Container>
      </section>

      <CTA />
    </>
  );
}
