import express from "express";
import { getPreviousMeetings, getAllMeetingsController,updateMeetingController} from "../controllers/meetingController";
import { createMeeting } from "../controllers/calendarController";

const router = express.Router();
router.get("/", getPreviousMeetings);
router.get("/all", getAllMeetingsController);
router.post("/", createMeeting);  
router.patch("/:id", updateMeetingController);

export default router;