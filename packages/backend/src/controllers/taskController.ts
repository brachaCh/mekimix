
import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';
import { log } from 'console';

//http://localhost:3001/api/tasks/getTasks?meetingId=123e4567-e89b-12d3-a456-426614174000
export const getTasks = async (req: Request, res: Response) => {
  const { meetingId } = req.query;
  console.log("📥 Received meetingId:", meetingId);

  if (!meetingId || typeof meetingId !== 'string') {
    console.error("❌ meetingId missing or not a string:", meetingId);
    return res.status(400).json({ error: 'Missing or invalid meetingId (not a string)' });
  }

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(meetingId)) {
    console.error("❌ meetingId is not a valid UUID format:", meetingId);
    return res.status(400).json({ error: 'Invalid meetingId format (must be UUID)' });
  }

  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('meeting_id', meetingId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error("❌ Supabase select error object:", error);
      return res.status(500).json({ error: 'Failed to fetch tasks from database' });
    }

    console.log(`✅ ${data.length} tasks fetched successfully`);
    return res.json(data);

  } catch (e) {
    console.error("❌ Unexpected error in getTasks:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};

//http://localhost:3001/api/tasks/createTask
//{
//   "meeting_id": "123e4567-e89b-12d3-a456-426614174000",
//   "familyId": "456e4567-e89b-12d3-a456-426614174000",
//   "description": "בדיקת יצירת משימה",
//   "status": "completed",
//   "comments": "אין כרגע הערות",
//   "originalMeetingId": null,
//   "completedAt": null
// }

export const createTask = async (req: Request, res: Response) => {
  console.log("📥 Incoming body:", req.body);

  const {
    meeting_id,
    familyId,
    description,
    status,
    comments,
    originalMeetingId,
    completedAt
  } = req.body;

  const insertObject = {
    meeting_id: meeting_id,
    family_id: familyId,
    description,
    status,
    comments,
    original_meeting_id: originalMeetingId,
    completed_at: completedAt ?? null
  };

  console.log("📤 Insert object:", insertObject);

  const { data, error } = await supabase
    .from('tasks')
    .insert([insertObject])
    .select()
    .single();

  if (error) {
    console.error("❌ Supabase insert error object:", error);
    return res.status(500).json({
      error: 'Failed to create task',
      details: error.details,
      hint: error.hint,
      message: error.message
    });
  }

  res.status(201).json(data);
};


// export const updateTask = async (req: Request, res: Response) => {
//   const { id } = req.params;
//   const {
//     meeting_id,
//     familyId,
//     description,
//     status,
//     comments,
//     originalMeetingId,
//     completedAt
//   } = req.body;

//   const { data, error } = await supabase
//     .from('tasks')
//     .update({
//       meeting_id: meeting_id,
//       family_id: familyId,
//       description,
//       status,
//       comments,
//       original_meeting_id: originalMeetingId,
//       completed_at: completedAt ?? null
//     })
//     .eq('id', id)
//     .select()
//     .single();

//   if (error) {
//     // return res.status(500).json({ error: 'Failed to update task' });
//       console.error("❌ Supabase insert error object:", error);
//   return res.status(500).json({ error: 'Failed to update task' });
//   }

//   res.json(data);
// };



// http://localhost:3001/api/tasks/updateTask/550e8400-e29b-41d4-a716-446655440000

// {
//   "meeting_id": "123e4567-e89b-12d3-a456-426614174000",
//   "familyId": "456e4567-e89b-12d3-a456-426614174000",
//   "description": "עדכון תיאור המשימה",
//   "status": "completed",
//   "comments": "הערות מעודכנות",
//   "originalMeetingId": null,
//   "completedAt": null
// }
export const updateTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const {
    meeting_id,
    familyId,
    description,
    status,
    comments,
    originalMeetingId,
    completedAt
  } = req.body;

  console.log("📥 Received task id:", id);

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  if (!id || typeof id !== 'string') {
    console.error("❌ Missing or invalid task id parameter");
    return res.status(400).json({ error: 'Missing or invalid task id parameter' });
  }

  if (!uuidRegex.test(id)) {
    console.error("❌ Task id is not a valid UUID:", id);
    return res.status(400).json({ error: 'Task id must be a valid UUID' });
  }

  console.log("📥 Incoming update data:", req.body);

  try {
    const { data, error } = await supabase
      .from('tasks')
      .update({
        meeting_id: meeting_id,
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
      console.error("❌ Supabase update error object:", error);
      return res.status(500).json({ error: 'Failed to update task' });
    }

    console.log("✅ Task updated successfully:", data);
    return res.json(data);

  } catch (e) {
    console.error("❌ Unexpected error in updateTask:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};
