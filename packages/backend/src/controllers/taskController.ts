
import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';
import { log } from 'console';

export const getTasks = async (req: Request, res: Response) => {
  const { meetingId } = req.query;
console.log("meetingId", meetingId);
  if (!meetingId || typeof meetingId !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid meetingId' });
  }

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('meeting_id', meetingId)
    .order('created_at', { ascending: true });

  if (error) {
    // return res.status(500).json({ error: 'Failed to fetch tasks' });
      console.error("❌ Supabase select error object:", error);
  return res.status(500).json({ error: 'Failed to fetch tasks' });
  }

  res.json(data);
};

// POST /api/tasks
export const createTask = async (req: Request, res: Response) => {
    console.log("Creating task", req.body);

  const {
    meetingId,
    familyId,
    description,
    status,
    comments,
    originalMeetingId,
    completedAt
  } = req.body;

  const { data, error } = await supabase
    .from('tasks')
    .insert([{
      meeting_id: meetingId,
      family_id: familyId,
      description,
      status,
      comments,
      original_meeting_id: originalMeetingId,
      completed_at: completedAt ?? null
    }])
    .select()
    .single(); // מחזיר רק אובייקט אחד במקום מערך

  if (error) {
    // return res.status(500).json({ error: 'Failed to create task' });
    console.error("❌ Supabase insert error object:", error);
  return res.status(500).json({ error: 'Failed to create task' });

}

  res.status(201).json(data);
};

// PATCH /api/tasks/:id
export const updateTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const {
    meetingId,
    familyId,
    description,
    status,
    comments,
    originalMeetingId,
    completedAt
  } = req.body;

  const { data, error } = await supabase
    .from('tasks')
    .update({
      meeting_id: meetingId,
      family_id: familyId,
      description,
      status,
      comments,
      original_meeting_id: originalMeetingId,
      completed_at: completedAt ?? null
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    // return res.status(500).json({ error: 'Failed to update task' });
      console.error("❌ Supabase insert error object:", error);
  return res.status(500).json({ error: 'Failed to update task' });
  }

  res.json(data);
};
