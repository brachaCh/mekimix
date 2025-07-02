import { supabase } from "./supabaseClient";
import type { Meeting } from "../../../shared/src/types/Meeting";

export const getMeetingsForFamily = async (
  familyId: string,
  sort?: string
): Promise<Meeting[]> => {
  let query = supabase
    .from("meetings")
    .select("*")
    .eq("family_id", familyId)
    .lt("date", new Date().toISOString());
  if (sort === "dateDesc") {
    query = query.order("date", { ascending: false });
  }
  const { data, error } = await query;
  if (error) {
    throw error;
  }
  return data as Meeting[];
};

export const getAllMeetings = async (): Promise<Meeting[]> => {
  const { data, error } = await supabase
    .from("meetings")
    .select("*");
  if (error) {
    throw error;
  }
  return data as Meeting[];
};