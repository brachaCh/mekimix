//  export default App;

import jsPDF from 'jspdf';
import AlefNormal from './AlefFont';
import meetingAPI, { MeetingWithFinancialData } from '../api/Meetings';


// function reverseHebrewText(text: string): string {
//   return text.split('').reverse().join('');
// }
const reverseHebrewText = (str: string) => str.split('').reverse().join('');


export async function generateMeetingPdf() {
  try {
    const meetingId = '32d262bf-85a7-40e2-86fc-ac6809c3856d';
    const response = await meetingAPI.getMeetingWithFinancial(meetingId);
    const meeting: MeetingWithFinancialData = response.data;
console.log('Generating PDF for meeting:', meeting);

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // 👉 הוספת פונט עברי
    doc.addFileToVFS('Alef.ttf', AlefNormal);
    doc.addFont('Alef.ttf', 'Alef', 'normal');
    doc.setFont('Alef', 'normal');

    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 20;
    const lineHeight = 10;

    // כותרת
    doc.setFontSize(18);
    doc.text(reverseHebrewText('סיכום פגישה'), pageWidth - 20, y, { align: 'right' });
    y += lineHeight * 2;

    // פרטים כלליים
    doc.setFontSize(12);
    doc.text(reverseHebrewText(`תאריך: ${meeting.date}`), pageWidth - 20, y, { align: 'right' });
    y += lineHeight;
    doc.text((`מיקום: ${meeting.location}`), pageWidth - 20, y, { align: 'right' });
    y += lineHeight * 2;

    // סקירה פיננסית
    doc.setFontSize(14);
    doc.text(reverseHebrewText('סקירה פיננסית'), pageWidth - 20, y, { align: 'right' });
    y += lineHeight;

    doc.setFontSize(12);
    const fin = meeting.financialData;

    // if (fin) {
    //   if (fin.income !== undefined) {
    //     doc.text(`הכנסות: ${fin.income} ₪`, pageWidth - 20, y, { align: 'right' });
    //     y += lineHeight;
    //   }
    //   if (fin.expenses !== undefined) {
    //     doc.text(`הוצאות: ${fin.expenses} ₪`, pageWidth - 20, y, { align: 'right' });
    //     y += lineHeight;
    //   }
    //   if (fin.debt !== undefined) {
    //     doc.text(`חוב: ${fin.debt} ₪`, pageWidth - 20, y, { align: 'right' });
    //     y += lineHeight;
    //   }
    // } else {
    //   doc.text('אין נתונים פיננסיים זמינים', pageWidth - 20, y, { align: 'right' });
    //   y += lineHeight;
    // }

    doc.save(`meeting-${meetingId}.pdf`);
  } catch (error) {
    console.error('שגיאה בשליפת נתוני פגישה או יצירת PDF:', error);
    alert('אירעה שגיאה ביצירת הקובץ. נסי שוב.');
  }
}
