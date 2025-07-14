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

function mapMeetingToCamelCase(meeting: any): Meeting {
  return {
   id: meeting.id,
    family_id: meeting.family_id,
    mentor_id: meeting.mentor_id,
    meeting_number: meeting.meeting_number,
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

function toSnakeCaseFinancialData(data: Partial<FinancialData>) {
  return {
    total_income: data.total_income,
    total_expenses: data.total_expenses,
    current_debt_amount: data.current_debt_amount,
    one_time_debt_repayment: data.one_time_debt_repayment,
    monthly_debt_repayment: data.monthly_debt_repayment,
    short_term_savings: data.short_term_savings,
    long_term_savings: data.long_term_savings,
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

export const getMeetingById = async (meetingId: string) => {
  const { data, error } = await supabase
    .from('meetings')
    .select('*')
    .eq('id', meetingId)
    .single();

  if (error) {
    console.error("Error fetching meeting by ID:", error);
    return null;
  }

  return data;
};

export const getMeetingWithFinancialData = async (meetingId: string) => {
  console.log("Getting meeting with financial data for ID:", meetingId);
  
  const { data: meeting, error: meetingError } = await supabase
    .from('meetings')
    .select('*')
    .eq('id', meetingId)
    .single();

  if (meetingError) {
    console.error("Error fetching meeting:", meetingError);
    throw meetingError;
  }

  let financialData = null;
  if (meeting.financial_data_id) {
    const { data: finData, error: finError } = await supabase
      .from('financial_data')
      .select('*')
      .eq('id', meeting.financial_data_id)
      .single();

    if (finError) {
      console.error("Error fetching financial data:", finError);
    } else {
      // המרה מsnake_case לcamelCase - זה החלק החשוב!
      financialData = {
        id: finData.id,
        totalIncome: finData.total_income || 0,
        totalExpenses: finData.total_expenses || 0,
        currentDebtAmount: finData.current_debt_amount || 0,
        incomeExpenseDifference: (finData.total_income || 0) - (finData.total_expenses || 0),
        oneTimeDebtRepayment: finData.one_time_debt_repayment || 0,
        monthlyDebtRepayment: finData.monthly_debt_repayment || 0,
        differenceAfterRepayment: ((finData.total_income || 0) - (finData.total_expenses || 0)) - (finData.one_time_debt_repayment || 0) - (finData.monthly_debt_repayment || 0),
        shortTermSavings: finData.short_term_savings || 0,
        longTermSavings: finData.long_term_savings || 0,
      };
    }
  }

  console.log("Returning meeting with financial data:", { ...meeting, financialData });

  return {
    ...meeting,
    financialData
  };
};
