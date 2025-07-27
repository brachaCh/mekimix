import type { BaseFamily } from "../../../shared/src/types/Family";
import { supabase } from "./supabaseClient";
import { parseISO, differenceInDays } from "date-fns";

export async function getInactiveFamiliesForMentor(mentorId: string): Promise<BaseFamily[]> {
  try {
      const { data: families, error: familyError } = await supabase
      .from("families")
      .select("id, family, status")
      .eq("mentor_id", mentorId);

    if (familyError) {
      throw new Error(`Error fetching families: ${familyError.message}`);
    }

    if (!families || families.length === 0) return [];

    const familyIds = families.map(f => f.id);

    const { data: meetings, error: meetingsError } = await supabase
      .from("meetings")
      .select("family_id, date")
      .in("family_id", familyIds)
      .order("date", { ascending: false });

    if (meetingsError) {
      throw new Error(`Error fetching meetings: ${meetingsError.message}`);
    }

    const lastMeetingMap = new Map<string, string>();
    meetings?.forEach((meeting) => {
      if (!lastMeetingMap.has(meeting.family_id)) {
        lastMeetingMap.set(meeting.family_id, meeting.date);
      }
    });

    const now = new Date();

    const inactiveFamilies: BaseFamily[] = families
      .filter((f) => {
        const dateStr = lastMeetingMap.get(f.id);
        if (!dateStr) return true; 
        const days = differenceInDays(now, parseISO(dateStr));
        return days >= 30;
      })
      .map((f) => ({
        id: f.id,
        familyName: f.family || "",
        status: f.status,
        lastMeetingDate: lastMeetingMap.get(f.id),
      }));

    return inactiveFamilies;
  } catch (error) {
    console.error("Error in getInactiveFamiliesForMentor:", error);
    throw error;
  }
}