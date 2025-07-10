import { Request, Response } from "express";
import { supabase } from "../services/supabaseClient";
import {
  Notification,
  NotificationStatus,
  NotificationType,
  RelatedEntityType,
  CreateNotificationDTO,
} from "../../../shared/src/types/Notification";


const mapDbToNotification = (dbRow: any): Notification => ({
  _id: dbRow._id,
  created_at: new Date(dbRow.created_at),
  updated_at: new Date(dbRow.updated_at),
  user_id: dbRow.user_id,
  type: dbRow.type,
  content: dbRow.content,
  date_time: new Date(dbRow.date_time),
  status: dbRow.status,
  related_entity_id: dbRow.related_entity_id,
  related_entity_type: dbRow.related_entity_type,
});


export const getNotifications = async (req: Request, res: Response) => {
  const { userId } = req.query;

  if (typeof userId !== "string") {
    return res
      .status(400)
      .json({ error: "Missing or invalid userId in query" });
  }

  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("date_time", { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  if (!data) {
    return res.status(404).json({ error: "No notifications found" });
  }

  const notifications: Notification[] = data.map(mapDbToNotification);
  return res.status(200).json(notifications);
};

export const createNotification = async (req: Request, res: Response) => {
  const {
    user_id,
    type,
    content,
    date_time,
    status,
    related_entity_id,
    related_entity_type,
  }: CreateNotificationDTO = req.body;

  try {
    const { data, error } = await supabase
      .from("notifications")
      .insert([
        {
          user_id: user_id,
          type,
          content,
          date_time:
            date_time instanceof Date ? date_time.toISOString() : date_time,
          status: status ?? NotificationStatus.UNREAD,
          related_entity_id: related_entity_id ?? null,
          related_entity_type: related_entity_type ?? null,
        },
      ])
      .select();

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    if (!data || data.length === 0) {
      return res
        .status(500)
        .json({ error: "Insert failed or returned empty data" });
    }

    const newNotification = mapDbToNotification(data[0]);
    return res.status(201).json(newNotification);
  } catch (err: any) {
    console.error("Unexpected error:", err);
    return res.status(500).json({ error: "Unexpected error" });
  }
};

export const updateNotification = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = req.body;
  
  try {
    const { data, error } = await supabase
      .from("notifications")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select();
    if (error) {
      return res.status(500).json({ error: error.message });
    }
    if (!data || data.length === 0) {
      return res.status(404).json({ error: "Notification not found or not updated" });
    }
    const updatedNotification = mapDbToNotification(data[0]);
    return res.status(200).json(updatedNotification);
    
  } catch (err: any) {
    console.error("Unexpected error:", err);
    return res.status(500).json({ error: "Unexpected error" });
  }
};

export const deleteNotification = async (req: Request, res: Response) => {
  const { id } = req.params;
  
  try {
    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("id", id);
    if (error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(204).send();

  } catch (err: any) {
    console.error("Unexpected error:", err);
    return res.status(500).json({ error: "Unexpected error" });
  }
};
