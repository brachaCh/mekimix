import express from "express";
import { getPreviousMeetings, getAllMeetingsController,updateMeetingController, getMeetingByIdHandler, deleteMeetingController} from "../controllers/meetingController";
import { createMeeting } from "../controllers/calendarController";

const router = express.Router();
router.get("/", getPreviousMeetings);
router.get("/all", getAllMeetingsController);
router.post("/", createMeeting);  
router.patch("/:id", updateMeetingController);
router.get('/:id', getMeetingByIdHandler);
router.delete("/:id", deleteMeetingController);
export default router;