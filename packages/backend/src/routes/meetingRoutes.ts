import { Router } from 'express';
import {
  getPreviousMeetings,
  getAllMeetingsController,
  updateMeetingController,
  getMeetingByIdHandler,
  deleteMeetingController,
  getMeetingByIdController,
  getMeetingWithFinancialDataController,
  getMeetingsForTomorrowController,
  createNewMeeting
} from "../controllers/meetingController";
import { createMeeting } from "../controllers/CalendarController";

const router: Router = Router();

router.get("/", getPreviousMeetings);
router.get("/all", getAllMeetingsController);
router.get("/:id", getMeetingByIdController);
router.get("/tomorrow", getMeetingsForTomorrowController);
router.get("/:id/full", getMeetingWithFinancialDataController);
router.post("/", createMeeting);
router.post("/createNewMeeting", createNewMeeting);
router.patch("/:id", updateMeetingController);
router.get("/:id", getMeetingByIdHandler);
router.delete("/:id", deleteMeetingController);

export default router;
