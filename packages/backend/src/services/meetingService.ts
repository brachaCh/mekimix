import { supabase } from "./supabaseClient";
import type { Meeting } from "../../../shared/src/types/Meeting";
import type { FinancialData } from "../../../shared/src/types/FinancialData";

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





export const carryOverFromPreviousMeeting = async (
  currentMeetingID: string,
  currentFamilyID: string
): Promise<void> => {
  const previousMeet = await getPreviousMeet(currentFamilyID);
  if (!previousMeet) {
    console.warn("No previous meeting found.");
    return;
  }
  const lastMeetingId = previousMeet.id;
  const { error } = await supabase
    .from("tasks")
    .update({ meeting_id: currentMeetingID ;original_meeting_id: lastMeetingId })
    .eq("family_id", currentFamilyID)
    .eq("meeting_id", lastMeetingId)
    .eq("is_complete", false);

  if (error) {
    throw error;
  }
};

const getPreviousMeet = async (
  familyId: string,
): Promise<Meeting|null> => {
  let data = await getMeetingsForFamily(familyId, "dateDesc");
  if (data.length > 0) {
    return data[0];
  }
  return null;
};