import express from "express";
import { 
  getPreviousMeetings, 
  getAllMeetingsController, 
  updateMeetingController, 
  getMeetingByIdController,
  getMeetingWithFinancialDataController,
  getMeetingByIdHandler,
  createMeetingController,
   getLatestMeetingController,
   createNewMeeting,
  deleteMeetingController,
  getMeetingsForTomorrowController
} from "../controllers/meetingController";
import { createMeeting } from "../controllers/CalendarController";

const router = express.Router();

router.get("/", getPreviousMeetings);
router.get("/all", getAllMeetingsController);
router.get("/:id", getMeetingByIdController);
router.get("/latest", getLatestMeetingController);
router.get("/tomorrow", getMeetingsForTomorrowController);
router.get('/:id/full', getMeetingWithFinancialDataController);
router.post("/calendar", createMeeting);
router.post("/dashboard", createMeetingController);
router.post("/", createMeeting);
router.post('/createNewMeeting', createNewMeeting);
router.patch("/:id", updateMeetingController);
router.get('/:id', getMeetingByIdHandler);
router.delete("/:id", deleteMeetingController);
export default router;