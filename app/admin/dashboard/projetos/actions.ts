"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { slugify, parseTechList } from "@/lib/utils";

export interface ProjectFormState {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Partial<
    Record<"name" | "description" | "image", string>
  >;
}

const initialState: ProjectFormState = { status: "idle" };
export { initialState as initialProjectFormState };

const IMAGE_BUCKET = "project-images";
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

async function ensureUniqueSlug(
  baseSlug: string,
  excludeId?: string
): Promise<string> {
  const supabase = createClient();
  let slug = baseSlug;
  let suffix = 1;

  // eslint-disable-next-line no-constant-condition
  while (true) {
    let query = supabase.from("projects").select("id").eq("slug", slug);
    if (excludeId) query = query.neq("id", excludeId);
    const { data } = await query.maybeSingle();

    if (!data) return slug;
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }
}

async function uploadProjectImage(file: File): Promise<string | null> {
  if (!file || file.size === 0) return null;

  const supabase = createClient();
  const extension = file.name.split(".").pop() || "jpg";
  const fileName = `${randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    console.error("Erro ao enviar imagem:", error.message);
    return null;
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(fileName);

  return publicUrl;
}

function readProjectFields(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    technologies: parseTechList(String(formData.get("technologies") ?? "")),
    projectUrl: String(formData.get("project_url") ?? "").trim() || null,
    githubUrl: String(formData.get("github_url") ?? "").trim() || null,
    image: formData.get("image") as File | null,
  };
}

export async function createProject(
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  const fields = readProjectFields(formData);
  const fieldErrors: ProjectFormState["fieldErrors"] = {};

  if (fields.name.length < 2) {
    fieldErrors.name = "Indique o nome do projeto.";
  }
  if (fields.description.length < 10) {
    fieldErrors.description = "A descrição deve ter pelo menos 10 caracteres.";
  }
  if (fields.image && fields.image.size > MAX_IMAGE_SIZE) {
    fieldErrors.image = "A imagem deve ter no máximo 5MB.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Verifique os campos assinalados.", fieldErrors };
  }

  const slug = await ensureUniqueSlug(slugify(fields.name));
  const imageUrl = fields.image ? await uploadProjectImage(fields.image) : null;

  const supabase = createClient();
  const { error } = await supabase.from("projects").insert({
    name: fields.name,
    slug,
    description: fields.description,
    technologies: fields.technologies,
    image_url: imageUrl,
    project_url: fields.projectUrl,
    github_url: fields.githubUrl,
  });

  if (error) {
    console.error("Erro ao criar projeto:", error.message);
    return {
      status: "error",
      message: "Não foi possível criar o projeto. Tente novamente.",
    };
  }

  revalidatePath("/projetos");
  revalidatePath("/admin/dashboard/projetos");
  redirect("/admin/dashboard/projetos");
}

export async function updateProject(
  id: string,
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  const fields = readProjectFields(formData);
  const fieldErrors: ProjectFormState["fieldErrors"] = {};

  if (fields.name.length < 2) {
    fieldErrors.name = "Indique o nome do projeto.";
  }
  if (fields.description.length < 10) {
    fieldErrors.description = "A descrição deve ter pelo menos 10 caracteres.";
  }
  if (fields.image && fields.image.size > MAX_IMAGE_SIZE) {
    fieldErrors.image = "A imagem deve ter no máximo 5MB.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Verifique os campos assinalados.", fieldErrors };
  }

  const supabase = createClient();

  const slug = await ensureUniqueSlug(slugify(fields.name), id);
  const newImageUrl = fields.image ? await uploadProjectImage(fields.image) : null;

  const updatePayload: Record<string, unknown> = {
    name: fields.name,
    slug,
    description: fields.description,
    technologies: fields.technologies,
    project_url: fields.projectUrl,
    github_url: fields.githubUrl,
  };

  if (newImageUrl) {
    updatePayload.image_url = newImageUrl;
  }

  const { error } = await supabase
    .from("projects")
    .update(updatePayload)
    .eq("id", id);

  if (error) {
    console.error("Erro ao atualizar projeto:", error.message);
    return {
      status: "error",
      message: "Não foi possível atualizar o projeto. Tente novamente.",
    };
  }

  revalidatePath("/projetos");
  revalidatePath(`/projetos/${slug}`);
  revalidatePath("/admin/dashboard/projetos");
  redirect("/admin/dashboard/projetos");
}

export async function deleteProject(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);

  if (error) {
    console.error("Erro ao eliminar projeto:", error.message);
    throw new Error("Não foi possível eliminar o projeto.");
  }

  revalidatePath("/projetos");
  revalidatePath("/admin/dashboard/projetos");
}
