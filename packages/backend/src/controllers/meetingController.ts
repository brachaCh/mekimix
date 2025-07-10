import { Request, Response } from "express";
import { getMeetingsForFamily, getAllMeetings, updateMeetingAndFinancialData, getMeetingById,getMeetingWithFinancialData } from "../services/meetingService";

export const getPreviousMeetings = async (req: Request, res: Response) => {
  const familyId = req.query.familyId as string;
  const sort = req.query.sort as string;
  if (!familyId) {
    return res.status(400).json({ success: false, error: "Missing familyId parameter" });
  }
  const validSortOptions = ["dateDesc"];
  if (sort && !validSortOptions.includes(sort)) {
    return res.status(400).json({ success: false, error: "Invalid sort parameter" });
  }
  try {

    const meetings = await getMeetingsForFamily(familyId, sort);
    res.status(200).json({ success: true, data: meetings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to retrieve meetings" });
  }
};

export const getAllMeetingsController = async (req: Request, res: Response) => {
  try {
    const meetings = await getAllMeetings();
    res.json(meetings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to retrieve all meetings" });
  }
};

// export const updateMeetingController = async (req: Request, res: Response) => {
//   const meetingId = req.params.id;
//   const { recommendations, financialData } = req.body;

//   if (!meetingId) {
//     return res.status(400).json({ success: false, error: "Missing meeting ID" });
//   }

//   try {
    
//     const updated = await updateMeetingAndFinancialData(meetingId, recommendations, financialData);

//     if (!updated) {
//       return res.status(404).json({ success: false, error: "Meeting not found" });
//     }

//     res.status(200).json({ success: true, data: updated });
//   } catch (error) {
//     console.error("Error updating meeting and financial data:", error);
//     res.status(500).json({ success: false, error: "Failed to update meeting" });
//   }
// };

export const getMeetingByIdController = async (req: Request, res: Response) => {
  const meetingId = req.params.id;

  if (!meetingId) {
    return res.status(400).json({ success: false, error: "Missing meeting ID" });
  }

  try {
    const meeting = await getMeetingById(meetingId);
    if (!meeting) {
      return res.status(404).json({ success: false, error: "Meeting not found" });
    }

    res.status(200).json({ success: true, data: meeting });
  } catch (error) {
    console.error("Error retrieving meeting:", error);
    res.status(500).json({ success: false, error: "Failed to retrieve meeting" });
  }
};

export const getMeetingWithFinancialDataController = async (req: Request, res: Response) => {
  const meetingId = req.params.id;

  if (!meetingId) {
    return res.status(400).json({ success: false, error: "Missing meeting ID" });
  }

  try {
    const meeting = await getMeetingWithFinancialData(meetingId);
    if (!meeting) {
      return res.status(404).json({ success: false, error: "Meeting not found" });
    }

    res.status(200).json({ success: true, data: meeting });
  } catch (error) {
    console.error("Error retrieving meeting with financial data:", error);
    res.status(500).json({ success: false, error: "Failed to retrieve meeting" });
  }
};

export const updateMeetingController = async (req: Request, res: Response) => {
  const meetingId = req.params.id;
  const { recommendations, financialData } = req.body;

  if (!meetingId) {
    return res.status(400).json({ success: false, error: "Missing meeting ID" });
  }

  try {
    const updated = await updateMeetingAndFinancialData(meetingId, recommendations, financialData);

    if (!updated) {
      return res.status(404).json({ success: false, error: "Meeting not found" });
    }

    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating meeting and financial data:", error);
    res.status(500).json({ success: false, error: "Failed to update meeting" });
  }
};