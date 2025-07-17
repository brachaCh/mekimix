import { getFinancialDataById } from './financialService';
import { getMeetingById } from './meetingService'; // נניח שכבר יש לך את זה
import { getTasksServiceByFamilyId } from './taskService';

export async function getPdfData(meetingId: string, familyId: string) {
  const meeting = await getMeetingById(meetingId);
  if (!meeting) throw new Error('Meeting not found');

  const tasks = await getTasksServiceByFamilyId(familyId);
  if (!tasks) throw new Error('Tasks not found');

 let financialData = null;
if (meeting.financial_data_id) {
  financialData = await getFinancialDataById(meeting.financial_data_id);
  if (!financialData) throw new Error('Financial data not found');
}

  return { meeting, tasks, financialData };
}
