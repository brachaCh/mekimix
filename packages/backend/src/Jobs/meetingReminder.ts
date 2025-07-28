import cron from "node-cron";
import type { Meeting } from "@mekimix/shared/src/types/Meeting";
import { getMeetingsForTomorrowController } from "../controllers/meetingController";
import { getMentorById } from "../services/adminService";
import { sendEmail } from "../services/emailService";
import { getFamilyById } from "../services/familyService";

const formatTime = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
}

const sendMeetingReminder = async (toEmail: string, meetings: Meeting[]) => {
  const htmlRows = meetings.map((meet) => {
    return `
    <div style="margin-bottom: 10px; text-align: right; word-break: break-word; white-space: normal; font-size: 13px;">
      <strong>שעה:</strong> ${formatTime(meet.date)} |
      <strong>מיקום:</strong> ${meet.location} |
      <strong>מס' פגישה:</strong> ${meet.meeting_number} |
      <strong>משתתפים:</strong> ${meet.attendees.join(', ')}
    </div>
  `;
  }).join('');

  const html = `
  <div dir="rtl" style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin-right: 0; margin-left: auto; text-align: right;">
    <h2 style="color: #2a2a2a;">שלום וברכה!</h2>
    <hr style="border: none; border-top: 1px solid #ccc; margin: 10px 0;" />

    <p style="margin-bottom: 5px;">מחר צפויות לך הפגישות הבאות:</p>

    <div style="margin-top: 10px; font-size: 15px; line-height: 1.8;">
      ${htmlRows}
    </div>

    <p style="margin-top: 25px;">
      אנא ודא שהכל מוכן מראש.
        בהצלחה!<br/>
    </p>
    <p style="margin-top: 30px;">
    נא לא להשיב למייל זה.<br/>
    </p>
  </div>
`;
  try {
    await sendEmail(toEmail, " :🔔 תזכורת עבור הפגישות מחר! ", html);
    console.log("Reminder email sent to:", toEmail);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};


const sendFamilyReminder = async (toEmail: string, meeting: Meeting) => {
  const html = `
  <div dir="rtl" style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin-right: 0; margin-left: auto; text-align: right;">
    <h2 style="color: #2a2a2a;">שלום משפחה יקרה,</h2>
    <hr style="border: none; border-top: 1px solid #ccc; margin: 10px 0;" />
    <p>תזכורת: מחר מתוכננת לכם פגישה:</p>
    <div>
      <strong>שעה:</strong> ${formatTime(meeting.date)}<br/>
      <strong>מיקום:</strong> ${meeting.location}<br/>
      <strong>משתתפים:</strong> ${meeting.attendees.join(', ')}
    </div>
    <p style="margin-top: 25px;">נשמח לראותכם בזמן!</p>
    <p style="margin-top: 30px;">נא לא להשיב למייל זה.</p>
  </div>
`;

  try {
    await sendEmail(toEmail, "🔔 תזכורת לפגישה מחר", html);
    console.log("Reminder email sent to family:", toEmail);
  } catch (error) {
    console.error("Error sending email to family:", error);
  }
};



export const startAppointmentReminderJob = async () => {
  cron.schedule("0 11 * * *", async () => {
    const meetings: Meeting[] = await getMeetingsForTomorrowController();

    const meetingsByMentor = meetings.reduce<Record<string, Meeting[]>>((acc, meeting) => {
      const mentorId = meeting.mentor_id;
      if (mentorId) {
        (acc[mentorId] ||= []).push(meeting);
      }
      return acc;
    }, {});

    await Promise.all(
      meetings.map(async (meeting) => {
        if (!meeting.family_id) return;

        const family = await getFamilyById(meeting.family_id);
        if (family?.email) {
          await sendFamilyReminder("yael0504105302@gmail.com", meeting);
        } else {
          console.warn(`⚠️ No email for family ID ${meeting.family_id}`);
        }
      })
    );
    await Promise.all(
      Object.entries(meetingsByMentor).map(async ([mentorId, mentorMeetings]) => {
        const mentor = await getMentorById(mentorId);
        if (!mentor) {
          console.warn(`⚠️ Mentor not found for ID ${mentorId}`);
          return;
        }
        const { email, receive_emails } = mentor;
        if (receive_emails && email) {
          sendMeetingReminder("yael0504105302@gmail.com", mentorMeetings);
        }
        else {
          console.warn(`⚠️ No email address found for mentor${mentorId}`);
        }
      })
    );
  });
};







