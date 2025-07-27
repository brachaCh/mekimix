import { supabase } from "./supabaseClient" 

interface FamilyMentor {
  id: string;
  familyName: string;
}
interface Mentor {
  id: string;
  name: string;
  familyCount: number;
  active: boolean; 
  families: FamilyMentor[]; 
}

interface Family {
  id: string;
  familyName: string;
  status: string;
  lastMeetingDate?: string;
}

export async function getMentors(): Promise<Mentor[]> {
  try {
    const { data: mentors, error } = await supabase
      .from('users')
      .select('id, name, active')
      .eq('role', 'mentor');

    if (error) throw new Error(`Error fetching mentors: ${error.message}`);
    if (!mentors) return [];

    const mentorIds = mentors.map(m => m.id);

    const { data: families, error: familyError } = await supabase
      .from('families')
      .select('id, family, mentor_id')
      .in('mentor_id', mentorIds);

    if (familyError) throw new Error(`Error fetching families: ${familyError.message}`);

    const mentorFamilyMap = new Map<string, FamilyMentor[]>();
    families?.forEach(f => {
      if (f.mentor_id) {
        const list = mentorFamilyMap.get(f.mentor_id) || [];
        list.push({
          id: f.id,
          familyName: f.family || ''
        });
        mentorFamilyMap.set(f.mentor_id, list);
      }
    });

    return mentors.map(mentor => ({
      id: mentor.id,
      name: mentor.name,
      active: mentor.active,
      familyCount: mentorFamilyMap.get(mentor.id)?.length || 0, 
      families: mentorFamilyMap.get(mentor.id) || []            
    }));
  } catch (error) {
    console.error('Error in getMentors:', error);
    throw error;
  }
}


export async function getFamilies(): Promise<Family[]> {
  try {
    const { data: families, error } = await supabase
      .from('families')
      .select('id, family, status');

    if (error) throw new Error(`Error fetching families: ${error.message}`);

    if (!families) return [];

    const familyIds = families.map(f => f.id);
    const { data: lastMeetings, error: meetingError } = await supabase
      .from('meetings')
      .select('family_id, date')
      .in('family_id', familyIds)
      .order('date', { ascending: false });

    if (meetingError) throw new Error(`Error fetching last meetings: ${meetingError.message}`);
    const lastMeetingDateMap = new Map<string, string>();
    lastMeetings?.forEach(meeting => {
      if (!lastMeetingDateMap.has(meeting.family_id)) {
        lastMeetingDateMap.set(meeting.family_id, meeting.date);
      }
    });

    return families.map(f => ({
      id: f.id,
      familyName: f.family || '',
      status: f.status,
      lastMeetingDate: lastMeetingDateMap.get(f.id)
    }));
  } catch (error) {
    console.error('Error in getFamilies:', error);
    throw error;
  }
}
export const getMentorById = async (id: string): Promise<{
  id: string;
  email: string;
  receive_emails:boolean;
} | null> => {
  const { data, error } = await supabase
    .from('users')
    .select('id, email, receive_emails')
    .eq('id', id)
    .single();

  if (error || !data) {
    console.error(`⚠️ Error retrieving user${id}:`, error.message);
    return null;
  }

  return data;
};