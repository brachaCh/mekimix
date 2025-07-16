
// import { generateMeetingPdf } from '../utils/generatePdf';

// import React, { useEffect, useState } from 'react';
// import meetingAPI, { MeetingWithFinancialData } from '../api/Meetings';

// interface DownloadPdfButtonProps {
//   meetingId: string;
// }

// const DownloadPdfButton: React.FC<DownloadPdfButtonProps> = ({ meetingId }) => {
//   const [meeting, setMeeting] = useState<MeetingWithFinancialData | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchMeeting = async () => {
//       try {
//         setLoading(true);
//         const response = await meetingAPI.getMeetingWithFinancial(meetingId);
//         setMeeting(response.data);
//         setError(null);
//         // שומרים את מזהה הפגישה לשימוש בפונקציית יצירת ה-PDF
//         localStorage.setItem('currentMeetingId', response.data.id);
//       } catch (err) {
//         setError('אירעה שגיאה בטעינת הפגישה');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchMeeting();
//   }, [meetingId]);

//   if (loading) return <p>טוען...</p>;
//   if (error || !meeting) return <p>{error ?? 'לא נמצאו נתונים'}</p>;

//   return (
//     <button onClick={() => generateMeetingPdf()}>
//       הורד PDF
//     </button>
//   );
// };

// export default DownloadPdfButton;

import { generateMeetingPdf } from '../utils/generatePdf';
import React, { useEffect, useState } from 'react';
import meetingAPI, { MeetingWithFinancialData } from '../api/Meetings';

const DownloadPdfButton: React.FC = () => {
  // ❗️כאן את מגדירה מזהה זמני לפגישה – להחלפה בעתיד ע"י Redux
  const TEMP_MEETING_ID = '32d262bf-85a7-40e2-86fc-ac6809c3856d'; // החליפי ל-id אמיתי כרגע

  const [meeting, setMeeting] = useState<MeetingWithFinancialData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMeeting = async () => {
      try {
        setLoading(true);
        const response = await meetingAPI.getMeetingWithFinancial(TEMP_MEETING_ID);
        setMeeting(response.data);
        setError(null);
        localStorage.setItem('currentMeetingId', response.data.id);
      } catch (err) {
        setError('אירעה שגיאה בטעינת הפגישה');
      } finally {
        setLoading(false);
      }
    };
    fetchMeeting();
  }, []);

  if (loading) return <p>טוען...</p>;
  if (error || !meeting) return <p>{error ?? 'לא נמצאו נתונים'}</p>;

  return (
    <button onClick={() => generateMeetingPdf()}>
      הורד PDF
    </button>
  );
};

export default DownloadPdfButton;
