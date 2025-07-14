import express from "express";
import { getPreviousMeetings, getAllMeetingsController,updateMeetingController, getMeetingByIdHandler, deleteMeetingController, getMeetingByIdController, getMeetingWithFinancialDataController} from "../controllers/meetingController";

import { createMeeting } from "../controllers/calendarController";

const router = express.Router();

router.get("/", getPreviousMeetings);
router.get("/all", getAllMeetingsController);
router.get("/:id", getMeetingByIdController);
router.get('/:id/full', getMeetingWithFinancialDataController);
router.post("/", createMeeting);
router.patch("/:id", updateMeetingController);
router.get('/:id', getMeetingByIdHandler);
router.delete("/:id", deleteMeetingController);
export default router;