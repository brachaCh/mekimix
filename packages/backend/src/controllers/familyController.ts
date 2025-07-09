import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';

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

export const updateFamily = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const familyId = req.params.id;
    const { name, phone, email, region, maritalStatus, numberOfChildren } = req.body;

    if (!familyId) {
      return res.status(400).json({ message: 'Family ID is required' });
    }

    const { data, error } = await supabase
      .from('families')
      .update({
        name,
        phone,
        email,
        region,
        marital_status: maritalStatus,
        number_of_children: numberOfChildren,
      })
      .eq('id', familyId)
      .select()
      .single();

    if (error) {
      console.error(error);
      return res.status(400).json({ message: 'Failed to update family' });
    }

    return res.json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const deleteFamily = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const familyId = req.params.id;

    if (!familyId) {
      return res.status(400).json({ message: 'Family ID is required' });
    }

    const { error } = await supabase
      .from('families')
      .delete()
      .eq('id', familyId);

    if (error) {
      console.error(error);
      return res.status(400).json({ message: 'Failed to delete family' });
    }

    return res.json({ message: 'Family deleted successfully' });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};
