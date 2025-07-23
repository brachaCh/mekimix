import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MEKIMI_EMAIL_ADDRESS,
    pass: process.env.MEKIMI_PASS,
  },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
  await transporter.sendMail({
    from: `"עמותת מקימי" <${process.env.MEKIMI_EMAIL_ADDRESS}>`,
    to,
    subject,
    html,
  });

  console.log("✅ המייל נשלח בהצלחה");
};

export const emailService = {
  sendMeetingConfirmation: async (meeting: any) => {
    console.log(
      `📧 Simulated email:
To: test@example.com
Subject: אישור פגישה
Body: מספר הפגישה: ${meeting.meeting_number}
תאריך: ${new Date(meeting.date).toLocaleString('he-IL')}
מיקום: ${meeting.location}`
    );
  },

  sendResetPasswordEmail: async (to: string, resetToken: string) => {
    const resetLink = `${process.env.RESET_PASSWORD_URL}?token=${resetToken}`;
    const html = `
      <div dir="rtl" style="font-family: Arial, sans-serif; color: #333;">
        <h2>שחזור סיסמה</h2>
        <p>שלום,</p>
        <p>כדי לאפס את הסיסמה שלך, לחצ/י על הקישור הבא:</p>
        <a href="${resetLink}">${resetLink}</a>
        <p>אם לא ביקשת איפוס סיסמה, פשוט התעלם/י מהמייל הזה.</p>
        <p>בברכה,<br/>עמותת מקימי</p>
      </div>
    `;
    await sendEmail(to, "שחזור סיסמה", html);
    ;
  }
};
