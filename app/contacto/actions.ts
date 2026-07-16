"use server";

import { createClient } from "@/lib/supabase/server";

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "phone" | "message", string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: ContactFormState["fieldErrors"] = {};

  if (name.length < 2) {
    fieldErrors.name = "Indique o seu nome completo.";
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Indique um email válido.";
  }
  if (message.length < 10) {
    fieldErrors.message = "A mensagem deve ter pelo menos 10 caracteres.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Verifique os campos assinalados.",
      fieldErrors,
    };
  }

  const supabase = createClient();
  const { error } = await supabase.from("contact_messages").insert({
    name,
    email,
    phone: phone || null,
    message,
  });

  if (error) {
    console.error("Erro ao gravar mensagem de contacto:", error.message);
    return {
      status: "error",
      message:
        "Não foi possível enviar a sua mensagem. Tente novamente dentro de instantes.",
    };
  }

  return {
    status: "success",
    message: "Mensagem enviada com sucesso! Entraremos em contacto em breve.",
  };
}
