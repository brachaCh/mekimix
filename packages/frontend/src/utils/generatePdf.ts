
// // import jsPDF from 'jspdf';
// // import 'jspdf-autotable';
// // import meetingAPI, { MeetingWithFinancialData } from '../api/Meetings';
// // export async function generateMeetingPdf() {
// //   const meetingId = "32d262bf-85a7-40e2-86fc-ac6809c3856d"; // מזהה בתוך הפונקציה
// //   try {
// //     const response = await meetingAPI.getMeetingWithFinancial(meetingId);
// //     const meeting: MeetingWithFinancialData = response.data;

// //     const doc = new jsPDF();

// //     doc.setFontSize(18);
// //     doc.text('סיכום פגישה', 20, 20);

// //     doc.setFontSize(12);
// //     doc.text(`תאריך: ${meeting.date}`, 20, 35);
// //     doc.text(`מיקום: ${meeting.location}`, 20, 45);
// //     // doc.text(`משתתפים: ${meeting.participants.join(', ')}`, 20, 55);

// //     // סקירה פיננסית
// //     const fin = meeting.financialData;
// //     console.log('Financial Data:', fin);
// //     console.log(meeting);
    
// //     let y = 70;
// //     const gap = 10;

// //     doc.setFontSize(14);
// //     doc.text('סקירה פיננסית', 20, y);
// //     y += gap;

// //     doc.setFontSize(12);
// //      doc.text(`הכנסות: ${meeting.mentor_id} ₪`, 20, y); y += gap;
// //     // doc.text(`הכנסות: ${fin.income} ₪`, 20, y); y += gap;
// //     // doc.text(`הוצאות: ${fin.expenses} ₪`, 20, y); y += gap;
// //     // doc.text(`חוב: ${fin.debt} ₪`, 20, y); y += gap;
// //     // doc.text(`החזר חד-פעמי: ${fin.oneTimeRepayment} ₪`, 20, y); y += gap;
// //     // doc.text(`החזר חודשי: ${fin.monthlyRepayment} ₪`, 20, y); y += gap;
// //     // doc.text(`חיסכון קצר טווח: ${fin.shortTermSavings} ₪`, 20, y); y += gap;
// //     // doc.text(`חיסכון ארוך טווח: ${fin.longTermSavings} ₪`, 20, y); y += gap;
// //     // doc.text(`סה"כ חיסכון: ${fin.totalSavings} ₪`, 20, y); y += gap;
// //     // doc.text(`יתרה נטו: ${fin.netBalance} ₪`, 20, y); y += gap;
// //     console.log(`meeting-${meetingId}.pdf`);

// //     doc.save(`meeting-${meetingId}.pdf`);
// //   } catch (error) {
// //     console.error('שגיאה בשליפת נתוני פגישה או יצירת PDF:', error);
// //     alert('אירעה שגיאה ביצירת הקובץ. נסה שוב.');
// //   }
// // }

// // import pdfMake from 'pdfmake/build/pdfmake';
// // import pdfFonts from 'pdfmake/build/vfs_fonts';
// import jsPDF from 'jspdf';
// import meetingAPI, { MeetingWithFinancialData } from '../api/Meetings';

// export async function generateMeetingPdf() {
//   const meetingId = '32d262bf-85a7-40e2-86fc-ac6809c3856d';

//   try {
//     const response = await meetingAPI.getMeetingWithFinancial(meetingId);
//     const meeting: MeetingWithFinancialData = response.data;

//     const doc = new jsPDF({
//       orientation: 'portrait',
//       unit: 'mm',
//       format: 'a4'
//     });

//     let y = 20; // התחלה מגובה 20 מ"מ
//     const gap = 10;

//     // כותרת
//     doc.setFontSize(18);
//     doc.text('סיכום פגישה', 200, y, { align: 'right' });
//     y += gap * 2;

//     // תאריך ומיקום
//     doc.setFontSize(12);
//     doc.text(`תאריך: ${meeting.date}`, 200, y, { align: 'right' }); y += gap;
//     doc.text(`מיקום: ${meeting.location}`, 200, y, { align: 'right' }); y += gap * 2;

//     // סקירה פיננסית
//     doc.setFontSize(14);
//     doc.text('סקירה פיננסית', 200, y, { align: 'right' }); y += gap;

//     doc.setFontSize(12);
//     doc.text(`הכנסות: ${meeting.mentor_id} ₪`, 200, y, { align: 'right' }); y += gap;

//     // ניתן להוסיף כאן את הנתונים הפיננסיים:
//     // const fin = meeting.financialData;
//     // doc.text(`הכנסות: ${fin.income} ₪`, 200, y, { align: 'right' }); y += gap;
//     // doc.text(`הוצאות: ${fin.expenses} ₪`, 200, y, { align: 'right' }); y += gap;
//     // ...

//     doc.save(`meeting-${meetingId}.pdf`);
//   } catch (error) {
//     console.error('שגיאה בשליפת נתוני פגישה או יצירת PDF:', error);
//     alert('אירעה שגיאה ביצירת הקובץ. נסי שוב.');
//   }
// }







// import jsPDF from 'jspdf';
// import meetingAPI, { MeetingWithFinancialData } from '../api/Meetings';

// export async function generateMeetingPdf() {
 
//  debugger
//     try {
//     const meetingId = '32d262bf-85a7-40e2-86fc-ac6809c3856d'; // מזהה הפגישה
//     const response = await meetingAPI.getMeetingWithFinancial(meetingId);
//     const meeting: MeetingWithFinancialData = response.data;

//     const doc = new jsPDF({
//       orientation: 'portrait',
//       unit: 'mm',
//       format: 'a4',
//     });

//     const pageWidth = doc.internal.pageSize.getWidth();
//     let y = 20; // התחלת גובה לדף
//     const lineHeight = 10;

//     doc.setFont('helvetica', 'bold');
//     doc.setFontSize(18);
//     doc.text('סיכום פגישה', pageWidth - 20, y, { align: 'right' });
//     y += lineHeight * 2;

//     doc.setFontSize(12);
//     doc.setFont('helvetica', 'normal');

//     doc.text(`תאריך: ${meeting.date}`, pageWidth - 20, y, { align: 'right' });
//     y += lineHeight;
//     doc.text(`מיקום: ${meeting.location}`, pageWidth - 20, y, { align: 'right' });
//     y += lineHeight * 2;

//     doc.setFont('helvetica', 'bold');
//     doc.setFontSize(14);
//     doc.text('סקירה פיננסית', pageWidth - 20, y, { align: 'right' });
//     y += lineHeight;

//     doc.setFont('helvetica', 'normal');
//     doc.setFontSize(12);

//     const fin = meeting.financialData;
//     // if (fin) {
//     //   if (fin.income !== undefined) {
//     //     doc.text(`הכנסות: ${fin.income} ₪`, pageWidth - 20, y, { align: 'right' });
//     //     y += lineHeight;
//     //   }
//     //   if (fin.expenses !== undefined) {
//     //     doc.text(`הוצאות: ${fin.expenses} ₪`, pageWidth - 20, y, { align: 'right' });
//     //     y += lineHeight;
//     //   }
//     //   if (fin.debt !== undefined) {
//     //     doc.text(`חוב: ${fin.debt} ₪`, pageWidth - 20, y, { align: 'right' });
//     //     y += lineHeight;
//     //   }
//     // } else {
//     //   doc.text('אין נתונים פיננסיים זמינים', pageWidth - 20, y, { align: 'right' });
//     //   y += lineHeight;
//     // }

//     doc.save(`meeting-${meetingId}.pdf`);
//   } catch (error) {
//     console.error('שגיאה בשליפת נתוני פגישה או יצירת PDF:', error);
//     alert('אירעה שגיאה ביצירת הקובץ. נסי שוב.');
//   }

// }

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
