import { supabase } from "./supabaseClient";

export const updateStatus = async (id: string, status: string) => {
  return supabase.from("families").update({ status }).eq("id", id);
};
