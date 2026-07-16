"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function markMessageAsRead(id: string, isRead: boolean) {
  const supabase = createClient();
  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id);

  if (error) {
    console.error("Erro ao atualizar mensagem:", error.message);
    throw new Error("Não foi possível atualizar a mensagem.");
  }

  revalidatePath("/admin/dashboard/mensagens");
}

export async function deleteMessage(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from("contact_messages").delete().eq("id", id);

  if (error) {
    console.error("Erro ao eliminar mensagem:", error.message);
    throw new Error("Não foi possível eliminar a mensagem.");
  }

  revalidatePath("/admin/dashboard/mensagens");
}
