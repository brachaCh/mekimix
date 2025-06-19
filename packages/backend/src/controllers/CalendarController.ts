import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';



export const getEventByDay=async (req: Request, res: Response) => {
const{mentorId,date}=req.query;

if(!mentorId||!date)
    return res.status(400).json({error:"Mentor ID and Date are required"});

const { data, error } = await supabase
.from('meetings')
.select('*').eq('date',date)
.eq('mentor_id', mentorId)
if (error) {
    return res.status(500).json({ error: 'Failed to fetch events' });
}
res.json(data);
}

export const getEventByMonth=async (req: Request, res: Response) => {
const { mentorId, month } = req.query;
if (!mentorId || !month) {
    return res.status(400).json({ error: 'Mentor ID and Month are required' });
}

  

  const { data, error } = await supabase
    .from('meetings')
    .select('*')
  .eq('mentor_id', mentorId)
 .gte('date', '2025-06-19T00:00:00')
.lte('date', '2025-06-19T23:59:59')

  if (error) {
    return res.status(500).json({ error: error.message });

  }
    res.json(data);
};



