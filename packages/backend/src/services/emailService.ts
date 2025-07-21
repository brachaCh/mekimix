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
  }
};
