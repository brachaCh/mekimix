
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
