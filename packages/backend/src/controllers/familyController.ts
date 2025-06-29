import { Request, Response } from 'express';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

export const getFamilyProfile = async (req: Request, res: Response) => {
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
