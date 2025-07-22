import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';
import { emailService } from '../services/emailService';

export const getMeetingsByDay = async (req: Request, res: Response) => {
  const { mentorId, date } = req.query;

const targetDate = new Date(date as string);
const startOfDay = new Date(targetDate);
startOfDay.setUTCHours(0, 0, 0, 0);

const endOfDay = new Date(startOfDay);
endOfDay.setUTCDate(endOfDay.getUTCDate() + 1);

const { data, error } = await supabase
    .from('meetings')
    .select('*')
    .eq('mentor_id', mentorId)
    .gte('date', startOfDay.toISOString())
    .lt('date', endOfDay.toISOString())
    .order('date', { ascending: true });

  if (error) {
    return res.status(500).json({ error: 'Failed to fetch events' });
  }

  res.json(data);
};

export const getMeetingsByMonth = async (req: Request, res: Response) => {
  const { mentorId, month } = req.query; 
  const startDate = new Date(`${month}-01`);
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + 1);

  const { data, error } = await supabase
    .from('meetings')
    .select('*')
    .eq('mentor_id', mentorId)
    .gte('date', startDate.toISOString())
    .lt('date', endDate.toISOString())
    .order('date', { ascending: true }); 

  if (error) {
    return res.status(500).json({ error: 'Failed to fetch events' });
  }

  res.json(data);
};

export const createMeeting = async (req: Request, res: Response) => {
  const {  date, location, meeting_number } = req.body;

  const { data, error } = await supabase
    .from('meetings')
    .insert([{  date, location, meeting_number }])
    .select();

  if (error) {
  console.error('❌ Supabase error:', error);
  return res.status(500).json({ error: error.message || 'Failed to create meeting' });
}

  if (data && data.length > 0) {
    const meeting = data[0];
    try {
      console.log('Sending confirmation email for meeting:', meeting);
      await emailService.sendMeetingConfirmation(meeting);
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
    }
  }
  res.status(201).json(data);
};
