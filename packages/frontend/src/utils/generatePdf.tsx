
import React from 'react';
import jsPDF from 'jspdf';
import { useGetPdfDataQuery } from '../api/PDFApi';
import Button from '../components/UI/Button';
import AlefNormal from './AlefFont';

interface PdfDataProps {
  meetingId: string;
  familyId: string;
}

const reverseHebrewText = (str: string) => str.split('').reverse().join('');

const PdfGenerator: React.FC<PdfDataProps> = ({ meetingId, familyId }) => {
  const { data, error, isLoading } = useGetPdfDataQuery({ meetingId, familyId });

  const generatePdf = () => {
    if (!data) return;

    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    doc.addFileToVFS('Alef.ttf', AlefNormal);
    doc.addFont('Alef.ttf', 'Alef', 'normal');
    doc.setFont('Alef', 'normal');

    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 20;
    const lineHeight = 10;

    doc.setFontSize(18);
    doc.text(reverseHebrewText('סיכום פגישה'), pageWidth - 10, y, { align: 'right' });
    y += lineHeight * 2;

    doc.setFontSize(12);
    doc.text(reverseHebrewText(`תאריך: ${new Date(data.meeting.date).toLocaleDateString('he-IL')}`), pageWidth - 10, y, { align: 'right' });
    y += lineHeight;
doc.text(`${data.meeting.location} :מיקום`, pageWidth - 10, y, { align: 'right' });

    // doc.text(reverseHebrewText(`מיקום: ${data.meeting.location}`), pageWidth - 10, y, { align: 'right' });
    y += lineHeight;

    doc.text(reverseHebrewText(`משתתפים: ${data.meeting.attendees.join(', ')}`), pageWidth - 10, y, { align: 'right' });
    y += lineHeight;

    // doc.text(reverseHebrewText(`פגישה הבאה: ${new Date(data.meeting.next_meeting_date.).toLocaleDateString('he-IL')}`), pageWidth - 10, y, { align: 'right' });
    y += lineHeight * 2;

    doc.setFontSize(14);
    doc.text(reverseHebrewText('משימות:'), pageWidth - 10, y, { align: 'right' });
    y += lineHeight;

    doc.setFontSize(12);
    data.tasks.forEach((task, i) => {
      const text = `${i + 1}. ${task.description} - ${task.status}`;
      doc.text(reverseHebrewText(text), pageWidth - 10, y, { align: 'right' });
      y += lineHeight;
      if (task.comments) {
        doc.text(reverseHebrewText(`הערות: ${task.comments}`), pageWidth - 10, y, { align: 'right' });
        y += lineHeight;
      }
    });

    y += lineHeight;
    doc.setFontSize(14);
    doc.text(reverseHebrewText('נתונים פיננסיים:'), pageWidth - 10, y, { align: 'right' });
    y += lineHeight;

    const f = data.financialData;
    const finRows = [
      `הכנסות כוללות: ${f.total_income} ש"ח`,
      `הוצאות כוללות: ${f.total_expenses} ש"ח`,
      `פער הכנסות/הוצאות: ${f.income_expense_difference} ש"ח`,
      `חוב נוכחי: ${f.current_debt_amount} ש"ח`,
      `החזר חוב חד פעמי: ${f.one_time_debt_repayment} ש"ח`,
      `החזר חוב חודשי: ${f.monthly_debt_repayment} ש"ח`,
      `פער לאחר החזר חוב: ${f.difference_after_repayment} ש"ח`,
      `חסכונות קצרי טווח: ${f.short_term_savings} ש"ח`,
      `חסכונות ארוכי טווח: ${f.long_term_savings} ש"ח`,
      // `סה"כ חסכונות: ${f.total_savings} ש"ח`,
      // `מאזן נטו: ${f.neto_balance} ש"ח`
    ];

    finRows.forEach(line => {
      doc.text(reverseHebrewText(line), pageWidth - 10, y, { align: 'right' });
      y += lineHeight;
    });

    doc.save(`meeting_${meetingId}.pdf`);
  };

  if (isLoading) return <p>טוען נתונים...</p>;
  if (error) return <p>שגיאה בטעינת נתונים</p>;

  return (
    <div>
      <Button onClick={generatePdf}>
        הורד PDF
      </Button>
    </div>
  );
};

export default PdfGenerator;



// import React from 'react';
// import jsPDF from 'jspdf';
// import { useSelector } from 'react-redux';
// import { useGetPdfDataQuery } from '../api/PDFApi';
// import Button from '../components/UI/Button';
// import AlefNormal from './AlefFont';
// import { skipToken } from '@reduxjs/toolkit/query';
// import { selectNewDate, selectNewFamilyId } from '../store/slices/meetingsSlice';

// const reverseHebrewText = (str: string) => str.split('').reverse().join('');

// const PdfGenerator: React.FC = () => {
//   // שליפת מזהי פגישה ומשפחה מהסטייט
//   const newDate = useSelector(selectNewDate);
//   const newFamilyId = useSelector(selectNewFamilyId);

//   // קריאה לשרת עם RTK Query
//   const { data, error, isLoading } = useGetPdfDataQuery(
//     newDate && newFamilyId
//       ? { meetingId: newDate, familyId: newFamilyId }
//       : skipToken
//   );

//   const generatePdf = () => {
//     if (!data) return;

//     const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
//     doc.addFileToVFS('Alef.ttf', AlefNormal);
//     doc.addFont('Alef.ttf', 'Alef', 'normal');
//     doc.setFont('Alef', 'normal');

//     const pageWidth = doc.internal.pageSize.getWidth();
//     let y = 20;
//     const lineHeight = 10;

//     doc.setFontSize(18);
//     doc.text(reverseHebrewText('סיכום פגישה'), pageWidth - 10, y, { align: 'right' });
//     y += lineHeight * 2;

//     doc.setFontSize(12);
//     doc.text(reverseHebrewText(`תאריך: ${new Date(data.meeting.date).toLocaleDateString('he-IL')}`), pageWidth - 10, y, { align: 'right' });
//     y += lineHeight;
//     doc.text(`${data.meeting.location} :מיקום`, pageWidth - 10, y, { align: 'right' });
//     y += lineHeight;
//     doc.text(reverseHebrewText(`משתתפים: ${data.meeting.attendees.join(', ')}`), pageWidth - 10, y, { align: 'right' });
//     y += lineHeight * 2;

//     doc.setFontSize(14);
//     doc.text(reverseHebrewText('משימות:'), pageWidth - 10, y, { align: 'right' });
//     y += lineHeight;

//     doc.setFontSize(12);
//     data.tasks.forEach((task, i) => {
//       const text = `${i + 1}. ${task.description} - ${task.status}`;
//       doc.text(reverseHebrewText(text), pageWidth - 10, y, { align: 'right' });
//       y += lineHeight;
//       if (task.comments) {
//         doc.text(reverseHebrewText(`הערות: ${task.comments}`), pageWidth - 10, y, { align: 'right' });
//         y += lineHeight;
//       }
//     });

//     y += lineHeight;
//     doc.setFontSize(14);
//     doc.text(reverseHebrewText('נתונים פיננסיים:'), pageWidth - 10, y, { align: 'right' });
//     y += lineHeight;

//     const f = data.financialData;
//     const finRows = [
//       `הכנסות כוללות: ${f.total_income} ש"ח`,
//       `הוצאות כוללות: ${f.total_expenses} ש"ח`,
//       `פער הכנסות/הוצאות: ${f.income_expense_difference} ש"ח`,
//       `חוב נוכחי: ${f.current_debt_amount} ש"ח`,
//       `החזר חוב חד פעמי: ${f.one_time_debt_repayment} ש"ח`,
//       `החזר חוב חודשי: ${f.monthly_debt_repayment} ש"ח`,
//       `פער לאחר החזר חוב: ${f.difference_after_repayment} ש"ח`,
//       `חסכונות קצרי טווח: ${f.short_term_savings} ש"ח`,
//       `חסכונות ארוכי טווח: ${f.long_term_savings} ש"ח`,
//     ];

//     finRows.forEach(line => {
//       doc.text(reverseHebrewText(line), pageWidth - 10, y, { align: 'right' });
//       y += lineHeight;
//     });

//     doc.save(`meeting_${newDate}.pdf`);
//   };

//   if (isLoading) return <p>טוען נתונים...</p>;
//   if (error) return <p>שגיאה בטעינת נתונים</p>;

//   return (
//     <div>
//       <Button onClick={generatePdf}>
//         הורד PDF
//       </Button>
//     </div>
//   );
// };

// export default PdfGenerator;
