import { getMentors, getFamilies } from "../services/admindashboardService"
import { Request, Response } from 'express';
export const  getAllMentors = async (req: Request, res: Response) => {
    try {
      const mentors = await getMentors();
      res.json({ success: true, data: mentors });
    } catch (error: any) {
      console.error('Error in getAllMentors:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

export const   getAllFamilies= async (req: Request, res: Response) => {
    try {
      const families = await getFamilies();
      res.json({ success: true, data: families });
    } catch (error: any) {
      console.error('Error in getAllFamilies:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
