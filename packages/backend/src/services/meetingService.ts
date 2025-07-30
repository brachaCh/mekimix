
import { supabase } from "./supabaseClient";
import type { Meeting } from "../../../shared/src/types/Meeting";
import type { FinancialData } from "../../../shared/src/types/FinancialData";
import { TaskStatus } from "../../../shared/src/types/Task";
import { sendEmail } from "./emailService";

export const getMeetingsForFamily = async (
  familyId: string,
  sort?: string,
  date?: string
): Promise<Meeting[]> => {
  let query = supabase
    .from("meetings")
    .select("*")
    .eq("family_id", familyId)
    .lt("date", new Date().toISOString());
  if (date) {
    const startOfDay = new Date(date);
    const endOfDay = new Date(date);
    endOfDay.setDate(endOfDay.getDate() + 1);
    query = query.gte("date", startOfDay.toISOString()).lt("date", endOfDay.toISOString());
  }
  if (sort === "dateDesc") {
    query = query.order("date", { ascending: false });
  }
  const { data, error } = await query;
  if (error) throw error;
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
    family_id: meeting.family_id,
    mentor_id: meeting.mentor_id,
    meeting_number: meeting.meeting_number,
    date: meeting.date,
    location: meeting.location,
    attendees: meeting.attendees,
    financial_data_id: meeting.financial_data_id,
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
  updatedFields: Partial<Meeting> & { financialData?: Partial<FinancialData> }
) => {
  const { financialData, ...meetingFields } = updatedFields;

  const { error: meetingError } = await supabase
    .from("meetings")
    .update(meetingFields)
    .eq("id", meetingId);

  if (meetingError) {
    console.error("Error updating meeting:", meetingError);
    throw meetingError;
  }

  if (financialData) {
    const { data: meetingData, error: fetchError } = await supabase
      .from("meetings")
      .select("financial_data_id")
      .eq("id", meetingId)
      .single();

    if (fetchError) {
      console.error("Error fetching meeting for financial data update:", fetchError);
      throw fetchError;
    }

    const financialDataId = meetingData?.financial_data_id;
    if (!financialDataId) {
      console.warn("No financial data ID found for meeting", meetingId);
    } else {
      const mappedFinancialData = toSnakeCaseFinancialData(financialData);

      const { error: financialError } = await supabase
        .from("financial_data")
        .update(mappedFinancialData)
        .eq("id", financialDataId);

      if (financialError) {
        console.error("Error updating financial data:", financialError);
        throw financialError;
      }
    }
  }

  const { data } = await supabase
    .from("meetings")
    .select("*")
    .eq("id", meetingId)
    .single();

  return { meeting: data };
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

export async function createMeeting(
  meetingData: Omit<Meeting, 'id' | 'created_at' | 'updated_at' | 'financial_data_id'>,
  financialData?: Partial<FinancialData>
): Promise<Meeting | null> {
  try {
    let newFinancialDataId: string | null = null;

    if (financialData) {
      const mappedFinancialData = toSnakeCaseFinancialData(financialData);
      const { data: finData, error: finError } = await supabase
        .from('financial_data')
        .insert([mappedFinancialData])
        .select()
        .single();

      if (finError) {
        console.error('Error inserting financial data:', finError);
        throw new Error(`Failed to create financial data: ${finError.message}`);
      }
      newFinancialDataId = finData.id;
    }

    const meetingToInsert = {
      ...meetingData,
      financial_data_id: newFinancialDataId,
    };

    const { data, error } = await supabase
      .from('meetings')
      .insert([meetingToInsert])
      .select()
      .single();

    if (error) {
      console.error('Error saving meeting:', error);
      throw new Error(`Failed to create meeting: ${error.message}`);
    }

    console.log('Meeting saved successfully:', data);
    carryOverFromPreviousMeeting(data.id, data.family_id);
    return mapMeetingToCamelCase(data);
  } catch (error) {
    console.error('An unexpected error occurred while creating meeting:', error);
    return null;
  }
}

export const getMeetingsForTomorrow = async () => {
  const now = new Date();
  const localNow = new Date(now.getTime() + (now.getTimezoneOffset() * 60000));
  const dayOfWeek = localNow.getDay();
  const targetDate = new Date(localNow);
  if (dayOfWeek === 4) {
    targetDate.setDate(localNow.getDate() + 3);
  } else {
    targetDate.setDate(localNow.getDate() + 1);
  }

  const startOfDay = new Date(targetDate);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(targetDate);
  endOfDay.setHours(23, 59, 59, 999);

  const startUTC = new Date(startOfDay.getTime() - (startOfDay.getTimezoneOffset() * 60000)).toISOString();
  const endUTC = new Date(endOfDay.getTime() - (endOfDay.getTimezoneOffset() * 60000)).toISOString();
  console.log("🔍 Checking meetings between:", startUTC, "and", endUTC);

  const { data, error } = await supabase
    .from("meetings")
    .select("*")
    .gte("date", startUTC)
    .lte("date", endUTC);

  if (error) {
    throw new Error("Failed to fetch meetings for the next working day: " + error.message);
  }
  return data as Meeting[];
};

export const getMentorEmailById = async (mentorId: string): Promise<string | null> => {
  const { data, error } = await supabase
    .from('users')
    .select('email')
    .eq('id', mentorId)
    .single();

  if (error || !data) {
    console.error("Error retrieving email for mentor:", error);
    return null;
  }
  return data.email;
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
    .update({ meeting_id: currentMeetingID, original_meeting_id: lastMeetingId })
    .eq("family_id", currentFamilyID)
    .eq("meeting_id", lastMeetingId)
    .in("status", [TaskStatus.PENDING, "בתהליך"]);
  console.log(`Carrying over tasks from meeting ${lastMeetingId} to ${currentMeetingID} for family ${currentFamilyID}`);
  if (error) {
    throw error;
  }
};

const getPreviousMeet = async (
  familyId: string,
): Promise<Meeting | null> => {
  let data = await getMeetingsForFamily(familyId, "dateDesc");
  console.log("Previous meetings:", data[0].id);
  if (data.length > 0) {
    return data[0];
  }
  return null;
};

const createEmailHtml = (meeting: Meeting): string => {
  const emailHtml = `
  <div style="font-family: Arial, sans-serif; direction: rtl;">
    <p>היי,</p>
    <p>הפגישה הבאה שלך בעמותת מקימי מתוכננת ל- <strong>${meeting.date}</strong></p>
    <p><strong>מיקום:</strong> ${meeting.location || "לא צוין מיקום"}</p>
    <p><strong>מספר פגישה:</strong> ${meeting.meeting_number}</p>
    <p><strong>משתתפים:</strong> ${meeting.attendees?.join(", ") || "לא צוין"}</p>
    ${
      meeting.next_meeting_date
        ? `<p><strong>תאריך פגישה הבאה:</strong> ${meeting.next_meeting_date}</p>`
        : ""
    }
    <p>אם יש לך שאלות או בקשות, אל תהסס/י לפנות אלינו בכל עת.</p>
    <p>תודה רבה,</p>
    <p>צוות מקימי</p>
  </div>
`;
  return emailHtml;
}
export const sendEmailMeeting = async (meetingId: string) => {
  try {
    const meeting = await getMeetingById(meetingId);
    if (!meeting) {
      console.error("❌ לא נמצאה פגישה עם מזהה:", meetingId);
      throw { success: false, error: "Meeting not found" };
    }
    const familyEmail = await supabase
      .from("families")
      .select("email")
      .eq("id", meeting.family_id)
      .single();
    if (!familyEmail.data) {
      console.error("❌ לא נמצאה כתובת אימייל למשפחה עם מזהה:", meeting.family_id);
      throw { success: false, error: "Family email not found" };
    }
    const subject = "פגישה בעמותת מקימי";
    const bodyEmail = createEmailHtml(meeting);

  
    sendEmail(familyEmail.data.email, subject, bodyEmail);
    console.log(":white_check_mark: המייל נשלח בהצלחה");
    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    console.error(":x: שגיאה בשליחת המייל:", error);
    throw { success: false, error };
  };

}


