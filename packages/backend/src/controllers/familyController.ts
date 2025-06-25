import { Request, Response } from 'express';
import Family from '../models/Family';



export const getFamilyProfile = async (req: Request, res: Response) => {
  try {
    const familyId = req.params.id;


    const family = await Family.findById(familyId).lean();

    if (!family) {
      return res.status(404).json({ message: 'Family not found' });
    }

    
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
