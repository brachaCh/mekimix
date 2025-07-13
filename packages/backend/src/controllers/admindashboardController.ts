import { getMentors, getFamilies } from "../services/admindashboardService"
import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';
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

// export const updateMentorStatus = async (req: Request, res: Response) => {

//   console.log(req.body);
//   console.log(req.params.id);

//   const { id } = req.params;
//   const { active } = req.body;

//   // const { error } = await supabase
//   //   .from('mentors')
//   //   .update({ active })
//   //   .eq('id', id);

//   const { data, error } = await supabase
//     .from('mentors')
//     .update({ active })
//     .eq('id', id)
//     .select();

//   console.log('data:', data);
//   console.log('error:', error);

//   if (error) {
//     console.error(error);
//     return res.status(500).json({ message: 'Failed to update mentor status' });
//   }

//   return res.status(200).json({ message: 'Status updated successfully' });
// };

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
