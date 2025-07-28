import { supabase } from "./supabaseClient";

export const getFamilyById = async (id: string) => {
  const { data, error } = await supabase
    .from("families")
    .select("email") // אפשר גם "*" אם את צריכה עוד שדות
    .eq("id", id)
    .single();

  if (error) {
    console.error(`❌ שגיאה בשליפת משפחה עם ID ${id}:`, error);
    return null;
  }

  return data;
};


export const updateStatus = async (id: string, status: string) => {
  return supabase.from("families").update({ status }).eq("id", id);
};