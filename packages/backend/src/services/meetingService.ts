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

function mapMeetingToCamelCase(meeting: any): Meeting {
  return {
    id: meeting.id,
    familyId: meeting.family_id,
    mentorId: meeting.mentor_id,
    meetingNumber: meeting.meeting_number,
    date: meeting.date,
    location: meeting.location,
    attendees: meeting.attendees,
    financial_data_id: meeting.financial_data_id,
    recommendations: meeting.recommendations,
    next_meeting_date: meeting.next_meeting_date,
    pdf_generated: meeting.pdf_generated,
    email_sent: meeting.email_sent,
    created_at: meeting.created_at,
    updated_at: meeting.updated_at,
  };
}

export const getMeetingById = async (id: string) => { 
 const { data, error } = await supabase
  .from("meetings")
  .select(`*, financial_data:financial_data (*), tasks:tasks!tasks_meeting_id_fkey (*)`)
  .eq("id", id)
  .single();
  if (error) {
    throw error;
  }
  return data;
};

function toSnakeCaseFinancialData(data: Partial<FinancialData>) {
  return {
    total_income: data.totalIncome,
    total_expenses: data.totalExpenses,
    current_debt_amount: data.currentDebtAmount,
    one_time_debt_repayment: data.oneTimeDebtRepayment,
    monthly_debt_repayment: data.monthlyDebtRepayment,
    short_term_savings: data.shortTermSavings,
    long_term_savings: data.longTermSavings,
  };
}

export const updateMeetingAndFinancialData = async (
  meetingId: string,
  recommendations?: string,
  financialData?: Partial<FinancialData>
): Promise<{ meeting: Meeting; financialData?: FinancialData } | null> => {
  const { data: rawMeeting, error: meetingFetchError } = await supabase
    .from("meetings")
    .select("*")
    .eq("id", meetingId)
    .single();

  if (meetingFetchError || !rawMeeting) {
    return null;
  }

  const meeting = mapMeetingToCamelCase(rawMeeting);

  if (recommendations !== undefined) {
    const { error: updateMeetingError } = await supabase
      .from("meetings")
      .update({ recommendations })
      .eq("id", meetingId);

    if (updateMeetingError) {
      throw updateMeetingError;
    }
  }

  let updatedFinancialData = undefined;
  if (financialData && meeting.financial_data_id) {
    const mappedData = toSnakeCaseFinancialData(financialData);
    console.log("Updating financial_data with:", mappedData);

    const { data, error } = await supabase
      .from("financial_data")
      .update(mappedData)
      .eq("id", meeting.financial_data_id)
      .select()
      .single();

    if (error) {
      console.error("Error updating financial_data:", error);
      throw error;
    }

    updatedFinancialData = data;
  } else if (financialData) {
    console.warn("financialData provided but financialDataId is missing. Skipping financial data update.");
  }

  return {
    meeting: {
      ...meeting,
      recommendations: recommendations ?? meeting.recommendations,
    },
    financialData: updatedFinancialData,
  };
};
export const deleteMeetingById = async (meetingId: string): Promise<boolean> => {
  const { error } = await supabase
    .from("meetings")
    .delete()
    .eq("id", meetingId);

  if (error) {
    console.error("Error deleting meeting:", error);
    throw error;
  }

  return true;
};