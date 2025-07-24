import { Response } from 'express';
import { getInactiveFamiliesForMentor } from '../services/mentorService';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';

export const getInactiveFamilies = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const mentorId = req.user?.id;

    console.log('🔍 מזהה מלווה מה-token:', mentorId);

    if (!mentorId) {
      return res.status(401).json({ success: false, error: 'אין גישה – לא התקבל מזהה מלווה.' });
    }

    const inactiveFamilies = await getInactiveFamiliesForMentor(mentorId);

    return res.status(200).json({ success: true, data: inactiveFamilies });
  } catch (error: any) {
    console.error('❌ שגיאה בעת שליפת משפחות לא פעילות:', error);
    return res.status(500).json({ success: false, error: 'שגיאה בשרת. נסה שוב מאוחר יותר.' });
  }
};