import { Request, Response } from 'express';
import Family from '../models/family'; // Import the Family model

// Controller לקבלת פרופיל משפחה לפי ID
export const getFamilyProfile = async (req: Request, res: Response) => {
  try {
    const familyId = req.params.id;

    // חיפוש המשפחה לפי ID
    const family = await Family.findById(familyId);

    if (!family) {
      return res.status(404).json({ message: 'Family not found' });
    }

    // החזרת מידע כללי על המשפחה
    return res.json({
      id: family._id,
      name: family.name,
      residenceLocation: family.residenceLocation,
      mentorId: family.mentorId,
      previousMentorIds: family.previousMentorIds,
      startDate: family.startDate,
      initialDebtAmount: family.initialDebtAmount,
      monthlyDebtRepayment: family.monthlyDebtRepayment,
      status: family.status,
      notes: family.notes,
      budgetSheetUrl: family.budgetSheetUrl,
      createdAt: family.createdAt,
      updatedAt: family.updatedAt,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};
