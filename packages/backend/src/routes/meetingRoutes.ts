import express from "express";
import { 
  getPreviousMeetings, 
  getAllMeetingsController, 
  updateMeetingController, 
  getMeetingByIdController,
  getMeetingWithFinancialDataController
} from "../controllers/meetingController";
import { createMeeting } from "../controllers/CalendarController";

const router = express.Router();

router.get("/", getPreviousMeetings);
router.get("/all", getAllMeetingsController);
router.get("/:id", getMeetingByIdController); 
router.get('/:id/full', getMeetingWithFinancialDataController);
router.post("/", createMeeting);
router.patch("/:id", updateMeetingController);


export default router;