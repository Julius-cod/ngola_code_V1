import { createClient } from "@/lib/supabase/server";
import type { ContactMessageRow } from "@/types/database";

export async function getMessages(): Promise<ContactMessageRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erro ao buscar mensagens:", error.message);
    return [];
  }

  return data ?? [];
}

export async function getMessagesStats() {
  const messages = await getMessages();
  return {
    total: messages.length,
    unread: messages.filter((message) => !message.is_read).length,
  };
}
