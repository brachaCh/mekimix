import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';

export const getFamilyProfile = async (req: Request, res: Response) => {
    console.log("getFamilyProfile called with id:", req.params.id);
  try {
    const familyId = req.params.id;
    
    if (!familyId) {
  return res.status(400).json({ message: 'Family ID is required' });
}

    const { data, error } = await supabase
      .from('families')
      .select('*')
      .eq('id', familyId)
      .single();

    if (error) {
      console.error(error);
      return res.status(404).json({ message: 'Family not found' });
    }

    return res.json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};


export const updateFamilyStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body; 
  const { error } = await supabase
    .from("families")
    .update({ status })
    .eq("id", id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(200).json({ message: "סטטוס עודכן בהצלחה" });
};

export const getAllFamilies = async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('families')
      .select('*');

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
