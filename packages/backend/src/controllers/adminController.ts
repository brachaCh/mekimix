import { getMentors, getFamilies } from "../services/adminService"
import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';
import bcrypt from "bcryptjs";

export const getAllMentors = async (req: Request, res: Response) => {
  try {
    const mentors = await getMentors();
    res.json({ success: true, data: mentors });
  } catch (error: any) {
    console.error('Error in getAllMentors:', error);
    res.status(500).json({ success: false, error: error.message });
  }
}

export const getAllFamilies = async (req: Request, res: Response) => {
  try {
    const families = await getFamilies();
    res.json({ success: true, data: families });
  } catch (error: any) {
    console.error('Error in getAllFamilies:', error);
    res.status(500).json({ success: false, error: error.message });
  }
}

export const updateMentorStatus = async (req: Request, res: Response) => {
  try {
    console.log(process.env.SUPABASE_SERVICE_ROLE_KEY)

    const { id } = req.params;
    const { active } = req.body;

    console.log('Updating mentor id:', id, 'to active:', active);

    const { data, error } = await supabase
      .from('users')
      .update({ active })
      .eq('id', id);

    if (error) {
      console.error('Supabase update error:', error);
      return res.status(500).json({ message: 'Failed to update mentor status', details: error.message });
    }

    return res.status(200).json({ message: 'Status updated successfully', data });
  } catch (err) {
    console.error('Unexpected error in updateMentorStatus:', err);
    return res.status(500).json({ message: 'Unexpected server error', error: err instanceof Error ? err.message : err });
  }
};

export const addMentor = async (req: Request, res: Response) => {
  try {
    const { id, name, email, password_hash, phone, role, active } = req.body;
    if (!name || !email || !password_hash) {
      return res.status(400).json({ error: 'שדות חובה חסרים' });
    }
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password_hash, saltRounds);
    const { data, error } = await supabase.from('users').insert({
      id,
      name,
      email,
      password_hash: hashedPassword,
      phone,
      role,
      active
    }).select().single();
    if (error) {
      console.error("שגיאה בהוספת משתמש:", error);
      return res.status(500).json({ error: 'שגיאה בשמירת המשתמש' });
    }
    res.status(200).json(data);
  } catch (err) {
    console.error("שגיאת שרת:", err);
    res.status(500).json({ error: 'שגיאת שרת פנימית' });
  }
};
