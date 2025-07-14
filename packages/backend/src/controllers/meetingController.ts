import { Request, Response } from "express";
import { getMeetingsForFamily, getAllMeetings, updateMeetingAndFinancialData, getMeetingById, getMeetingWithFinancialData } from "../services/meetingService";

export const getPreviousMeetings = async (req: Request, res: Response) => {
  const familyId = req.query.familyId as string;
  const sort = req.query.sort as string;
  const date = req.query.date as string;
  if (!familyId) {
    return res.status(400).json({
      success: false,
      error: "Missing familyId parameter",
    });
  }
  const validSortOptions = ["dateDesc"];
  if (sort && !validSortOptions.includes(sort)) {
    return res.status(400).json({
      success: false,
      error: "Invalid sort parameter",
    });
  }
  try {
    const meetings = await getMeetingsForFamily(familyId, sort, date);
    res.status(200).json({ success: true, data: meetings });
  } catch (error) {
    console.error("Error retrieving meetings:", error);
    res.status(500).json({
      success: false,
      error: "Failed to retrieve meetings",
    });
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

export const getMeetingByIdHandler = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id || typeof id !== "string") {
    return res.status(400).json({ error: "Missing or invalid meeting ID" });
  }
  try {
    const meeting = await getMeetingById(id);
    if (!meeting) {
      return res.status(404).json({ error: "Meeting not found" });
    }
    return res.json(meeting);
  } catch (err) {
    console.error("Error in getMeetingByIdHandler:", err);
    return res.status(500).json({ error: "Internal server error" });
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
