import { Request, Response } from 'express';
import supabase from '../supabase/client';

type Notification = {
  id: string;
  user_id: string;
  type: string;
  content: string;
  date_time: string;
  status: string;
  related_entity_id?: string | null;
  related_entity_type?: string | null;
  created_at: string;
  updated_at: string;
};

export const getNotifications = async (req: Request, res: Response) => {
  const { userId } = req.query;

  if (!userId || typeof userId !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid userId in query' });
  }

  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('date_time', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.status(200).json(data);
};

export const createNotification = async (req: Request, res: Response) => {
  const {
    userId,
    type,
    content,
    dateTime,
    status,
    relatedEntityId,
    relatedEntityType
  } = req.body;

  if (!userId || !type || !content || !dateTime) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const result = await supabase
      .from('notifications')
      .insert([
        {
          user_id: userId,
          type,
          content,
          date_time: dateTime,
          status: status || 'unread',
          related_entity_id: relatedEntityId || null,
          related_entity_type: relatedEntityType || null
        }
      ])
      .select();

    const data = result.data as Notification[];
    const error = result.error;

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: error.message });
    }

    if (!data || data.length === 0) {
      return res.status(500).json({ error: 'Insert failed or returned empty data' });
    }

    return res.status(201).json(data[0]);
  } catch (err: any) {
    console.error('Unexpected error:', err);
    return res.status(500).json({ error: 'Unexpected error' });
  }
};


