import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';

export const getMeetingsByDay= async (req: Request, res: Response) => {
  const { mentorId, date } = req.query;

  const { data, error } = await supabase
    .from('meetings')
    .select('*')
    .eq('date', date)
    .eq('mentor_id', mentorId)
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
