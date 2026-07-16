import { createClient } from "@/lib/supabase/server";
import type { ProjectRow } from "@/types/database";

/** Lista todos os projetos, mais recentes primeiro. */
export async function getProjects(): Promise<ProjectRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erro ao buscar projetos:", error.message);
    return [];
  }

  return data ?? [];
}

/** Lista os projetos mais recentes, limitados a `limit`. */
export async function getFeaturedProjects(
  limit = 3
): Promise<ProjectRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Erro ao buscar projetos em destaque:", error.message);
    return [];
  }

  return data ?? [];
}

/** Busca um único projeto pelo slug. */
export async function getProjectBySlug(
  slug: string
): Promise<ProjectRow | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Erro ao buscar projeto:", error.message);
    return null;
  }

  return data;
}

/** Busca um único projeto pelo id (usado no formulário de edição). */
export async function getProjectById(
  id: string
): Promise<ProjectRow | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Erro ao buscar projeto:", error.message);
    return null;
  }

  return data;
}
