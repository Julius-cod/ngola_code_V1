import { ArrowRight, FolderKanban } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/project-card";
import { getFeaturedProjects } from "@/lib/queries/projects";

export async function FeaturedProjects() {
  const projects = await getFeaturedProjects(3);

  return (
    <section className="py-24 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Portefólio"
            title="Projetos em destaque."
            description="Alguns dos produtos digitais que ajudámos a construir."
          />
          <Button href="/projetos" variant="ghost" className="shrink-0">
            Ver todos os projetos
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {projects.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="surface mt-12 flex flex-col items-center gap-3 rounded-2xl px-6 py-16 text-center">
            <FolderKanban className="h-8 w-8 text-ink-300 dark:text-ink-700" />
            <p className="text-sm text-ink-500 dark:text-ink-400">
              Ainda não há projetos publicados. Volte em breve.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
