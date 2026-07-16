"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { ImagePlus, Loader2, Save, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectFormState } from "@/app/admin/dashboard/projetos/actions";
import type { ProjectRow } from "@/types/database";

const initialState: ProjectFormState = { status: "idle" };

const inputStyles =
  "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-500 dark:border-ink-800 dark:bg-ink-900 dark:text-white dark:placeholder:text-ink-500";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{message}</p>;
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-600 px-6 text-sm font-medium text-white shadow-glow transition-colors hover:bg-brand-700 disabled:opacity-60 dark:bg-brand-500 dark:text-ink-950 dark:hover:bg-brand-400"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          A guardar...
        </>
      ) : (
        <>
          <Save className="h-4 w-4" />
          {label}
        </>
      )}
    </button>
  );
}

interface ProjectFormProps {
  action: (state: ProjectFormState, formData: FormData) => Promise<ProjectFormState>;
  project?: ProjectRow;
  submitLabel: string;
}

export function ProjectForm({ action, project, submitLabel }: ProjectFormProps) {
  const [state, formAction] = useFormState(action, initialState);
  const [preview, setPreview] = useState<string | null>(project?.image_url ?? null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  }

  function clearImage() {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300">
          Imagem do projeto
        </label>
        <div className="flex items-center gap-4">
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-ink-300 bg-ink-50 dark:border-ink-700 dark:bg-ink-900">
            {preview ? (
              <Image src={preview} alt="Pré-visualização" fill className="object-cover" />
            ) : (
              <ImagePlus className="h-6 w-6 text-ink-300 dark:text-ink-600" />
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="image"
              className="inline-flex h-9 w-fit cursor-pointer items-center rounded-full border border-ink-200 px-4 text-sm font-medium text-ink-700 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-ink-800 dark:text-ink-200 dark:hover:border-brand-500 dark:hover:text-brand-400"
            >
              Escolher imagem
            </label>
            <input
              ref={fileInputRef}
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            {preview && (
              <button
                type="button"
                onClick={clearImage}
                className="inline-flex items-center gap-1 text-xs text-ink-400 hover:text-red-600 dark:hover:text-red-400"
              >
                <X className="h-3 w-3" />
                Remover
              </button>
            )}
            <p className="text-xs text-ink-400 dark:text-ink-500">
              PNG ou JPG, até 5MB.
            </p>
          </div>
        </div>
        <FieldError message={state.fieldErrors?.image} />
      </div>

      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
        >
          Nome do projeto
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={project?.name}
          placeholder="Ex: Mukanda Store"
          className={cn(
            inputStyles,
            state.fieldErrors?.name && "border-red-400 dark:border-red-500"
          )}
        />
        <FieldError message={state.fieldErrors?.name} />
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
        >
          Descrição
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={project?.description}
          placeholder="Descreva o projeto, o problema resolvido e os resultados obtidos..."
          className={cn(
            inputStyles,
            "resize-none",
            state.fieldErrors?.description && "border-red-400 dark:border-red-500"
          )}
        />
        <FieldError message={state.fieldErrors?.description} />
      </div>

      <div>
        <label
          htmlFor="technologies"
          className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
        >
          Tecnologias{" "}
          <span className="text-ink-400">(separadas por vírgula)</span>
        </label>
        <input
          id="technologies"
          name="technologies"
          type="text"
          defaultValue={project?.technologies?.join(", ")}
          placeholder="Next.js, TypeScript, Tailwind CSS"
          className={inputStyles}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="project_url"
            className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
          >
            Link do projeto <span className="text-ink-400">(opcional)</span>
          </label>
          <input
            id="project_url"
            name="project_url"
            type="url"
            defaultValue={project?.project_url ?? ""}
            placeholder="https://..."
            className={inputStyles}
          />
        </div>

        <div>
          <label
            htmlFor="github_url"
            className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-300"
          >
            Link do GitHub <span className="text-ink-400">(opcional)</span>
          </label>
          <input
            id="github_url"
            name="github_url"
            type="url"
            defaultValue={project?.github_url ?? ""}
            placeholder="https://github.com/..."
            className={inputStyles}
          />
        </div>
      </div>

      {state.status === "error" && state.message && (
        <p className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
          <TriangleAlert className="h-4 w-4 shrink-0" />
          {state.message}
        </p>
      )}

      <SubmitButton label={submitLabel} />
    </form>
  );
}
