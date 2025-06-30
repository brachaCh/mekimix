import express from "express";
import { getPreviousMeetings,getAllMeetingsController } from "../controllers/meetingController";
const router = express.Router();
router.get("/", getPreviousMeetings);
router.get("/all", getAllMeetingsController);
export default router;