
// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { setMeeting, selectCurrentMeeting } from '../store/slices/meetingsSlice';
// import { skipToken } from '@reduxjs/toolkit/query';
// import { useGetPdfDataQuery } from '../api/PDFApi';
// import { jsPDF } from 'jspdf';
// import AlefNormal from './AlefFont';

// const MOCK_MEETING = {
//   id: '6fa7e54d-9a32-4f35-8161-829d1e6b8920',
//   family_id: '14a29511-bf01-40d2-b4ed-5896c3bc0a65',
//   date: new Date('2025-07-20').toISOString(),
//   mentor_id: '8e9f11e2-7a6a-4365-af96-bde41b505c69',
//   meeting_number: 1,
//   location: 'Jerusalem',
//   attendees: ['שושי דניאל', 'שמשון גולדברג'],
//   created_at: new Date(),
//   updated_at: new Date(),
//   financialData: {
//     id: '82389740-adda-43f6-ab3f-8b43e5b07687',
//     total_income: 0,
//     total_expenses: 0,
//     income_expense_difference: 0,
//     current_debt_amount: 0,
//     one_time_debt_repayment: 0,
//     monthly_debt_repayment: 0,
//     difference_after_repayment: 0,
//     short_term_savings: 0,
//     long_term_savings: 0,
//   }
// };

// const PdfDownloader: React.FC = () => {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(setMeeting(MOCK_MEETING));
//   }, [dispatch]);

//   const currentMeeting = useSelector(selectCurrentMeeting);
//   const meetingId = currentMeeting?.id;
//   const familyId = currentMeeting?.family_id;

//   const { data, isLoading, error } = useGetPdfDataQuery(
//     meetingId && familyId ? { meetingId, familyId } : skipToken
//   );

//   const rtl = (text: string) => text.split('').reverse().join('');

//   const handleDownload = () => {
//     if (!data) return;

//     const doc = new jsPDF();

//     doc.addFileToVFS('Alef-Regular.ttf', AlefNormal);
//     doc.addFont('Alef-Regular.ttf', 'Alef', 'normal');
//     doc.setFont('Alef');
//     doc.setFontSize(12);
//     let y =20;
//      doc.text(rtl(`מספר פגישה: ${data.meeting.meeting_number}`), 180, y, { align: 'right' });
//   y += 10;
//   doc.text(rtl(`תאריך: ${new Date(data.meeting.date).toLocaleDateString('he-IL')}`), 180, y, { align: 'right' });
//   y += 10;
//   doc.text(rtl(`מיקום: ${data.meeting.location}`), 180, y, { align: 'right' });
//   y += 10;

//   data.meeting.attendees.forEach((attendee: string) => {
//     doc.text(rtl(`נוכח: ${attendee}`), 180, y, { align: 'right' });
//     y += 10;
//   });

//   doc.text(rtl(`סך הכנסות: ${data.financialData.total_income}`), 180, y, { align: 'right' });
//   y += 10;
//   doc.text(rtl(`סך הוצאות: ${data.financialData.total_expenses}`), 180, y, { align: 'right' });
//   y += 10;
//   doc.text(rtl(`יתרה: ${data.financialData.income_expense_difference}`), 180, y, { align: 'right' });
//   y += 10;

//   doc.text(rtl(`חוב נוכחי: ${data.financialData.current_debt_amount}`), 180, y, { align: 'right' });
//   y += 10;
//   doc.text(rtl(`החזר חד פעמי: ${data.financialData.one_time_debt_repayment}`), 180, y, { align: 'right' });
//   y += 10;
//   doc.text(rtl(`החזר חודשי: ${data.financialData.monthly_debt_repayment}`), 180, y, { align: 'right' });
//   y += 10;

//   if (data.tasks && data.tasks.length > 0) {
    
//   y += 10;
//   doc.text(rtl('משימות:'), 180, y, { align: 'right' });
//   y += 10;

// data.tasks.forEach((task) => {
//   console.log(" כל האובייקט של המשימה:");
//   console.log(data.tasks); 
//   console.log("שדות נבחרים:");
//   console.log("Description:", task.description);
//   console.log("Status:", task.status);
//   console.log("Comments:", task.comments);
// });
//   data.tasks.forEach((task: any, index: number) => {
    
//     doc.text(rtl(`${index + 1}. סטטוס: ${task.status || 'אין מידע'}`), 180, y, { align: 'right' });
//     y += 10;
//     doc.text(rtl(`   תיאור: ${task.description || 'אין מידע'}`), 180, y, { align: 'right' });
//     y += 10;
//     doc.text(rtl(`   הערות: ${task.comments || 'אין מידע'}`), 180, y, { align: 'right' });
//     y += 15;

//     if (y > 280) {
//          doc.addPage();
//       y = 20;
//     }
    
//   });
// }
//     doc.save(`meeting-${meetingId}.pdf`);
//   };

//   if (isLoading) return <div>טוען נתונים...</div>;
//   if (error) return <div>שגיאה בטעינה</div>;

//   return (
//     <div className="p-4 border rounded shadow">
//       <h2 className="text-xl font-bold mb-2">הורדת דוח פגישה</h2>
//       <button
//         onClick={handleDownload}
//         className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//       >
//         הורד PDF
//       </button>
//     </div>
//   );
// };

// export default PdfDownloader;








import React from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentMeeting } from '../store/slices/meetingsSlice';
import { skipToken } from '@reduxjs/toolkit/query';
import { useGetPdfDataQuery } from '../api/PDFApi';
import { jsPDF } from 'jspdf';
import AlefNormal from './AlefFont';

const PdfDownloader: React.FC = () => {
  const currentMeeting = useSelector(selectCurrentMeeting);
  const meetingId = currentMeeting?.id;
  const familyId = currentMeeting?.family_id;

  const { data, isLoading, error } = useGetPdfDataQuery(
    meetingId && familyId ? { meetingId, familyId } : skipToken
  );

  const rtl = (text: string) => text.split('').reverse().join('');

  const handleDownload = () => {
    if (!data) return;

    const doc = new jsPDF();

    doc.addFileToVFS('Alef-Regular.ttf', AlefNormal);
    doc.addFont('Alef-Regular.ttf', 'Alef', 'normal');
    doc.setFont('Alef');
    doc.setFontSize(12);

    let y = 20;

    doc.text(rtl(`מספר פגישה: ${data.meeting.meeting_number}`), 180, y, { align: 'right' });
    y += 10;
    doc.text(rtl(`תאריך: ${new Date(data.meeting.date).toLocaleDateString('he-IL')}`), 180, y, { align: 'right' });
    y += 10;
    doc.text(rtl(`מיקום: ${data.meeting.location}`), 180, y, { align: 'right' });
    y += 10;

    data.meeting.attendees.forEach((attendee: string) => {
      doc.text(rtl(`נוכח: ${attendee}`), 180, y, { align: 'right' });
      y += 10;
    });

    doc.text(rtl(`סך הכנסות: ${data.financialData.total_income}`), 180, y, { align: 'right' });
    y += 10;
    doc.text(rtl(`סך הוצאות: ${data.financialData.total_expenses}`), 180, y, { align: 'right' });
    y += 10;
    doc.text(rtl(`יתרה: ${data.financialData.income_expense_difference}`), 180, y, { align: 'right' });
    y += 10;
    doc.text(rtl(`חוב נוכחי: ${data.financialData.current_debt_amount}`), 180, y, { align: 'right' });
    y += 10;
    doc.text(rtl(`החזר חד פעמי: ${data.financialData.one_time_debt_repayment}`), 180, y, { align: 'right' });
    y += 10;
    doc.text(rtl(`החזר חודשי: ${data.financialData.monthly_debt_repayment}`), 180, y, { align: 'right' });
    y += 10;

    if (data.tasks && data.tasks.length > 0) {
      y += 10;
      doc.text(rtl('משימות:'), 180, y, { align: 'right' });
      y += 10;

      data.tasks.forEach((task, index) => {
        console.log("🔹 כל האובייקט של המשימה:");
        console.log(task);

        console.log("🔸 שדות נבחרים:");
        console.log("Description:", task.description);
        console.log("Status:", task.status);
        console.log("Comments:", task.comments);

        doc.text(rtl(`${index + 1}. סטטוס: ${task.status || 'אין מידע'}`), 180, y, { align: 'right' });
        y += 10;
        doc.text(rtl(`   תיאור: ${task.description || 'אין מידע'}`), 180, y, { align: 'right' });
        y += 10;
        doc.text(rtl(`   הערות: ${task.comments || 'אין מידע'}`), 180, y, { align: 'right' });
        y += 15;

        if (y > 280) {
          doc.addPage();
          y = 20;
        }
      });
    }

    doc.save(`meeting-${meetingId}.pdf`);
  };

  if (isLoading) return <div>טוען נתונים...</div>;
  if (error) return <div>שגיאה בטעינה</div>;

  return (
    <div className="p-4 border rounded shadow">
      <h2 className="text-xl font-bold mb-2">הורדת דוח פגישה</h2>
      <button
        onClick={handleDownload}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        הורד PDF
      </button>
    </div>
  );
};

export default PdfDownloader;
