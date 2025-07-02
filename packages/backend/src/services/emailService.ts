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
