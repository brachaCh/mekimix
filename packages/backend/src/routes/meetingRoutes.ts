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
  createNewMeeting,
  getLatestMeetingController,
  createMeetingController,
  sendEmailMeetingController,
  
} from "../controllers/meetingController";
import { createMeeting } from "../controllers/calendarController";
import router from './dashboardRoutes';

router.post('/sendEmailMeeting/:id', sendEmailMeetingController);
router.get("/", getPreviousMeetings);
router.get("/all", getAllMeetingsController);
router.get("/:id", getMeetingByIdController);
router.get("/latest", getLatestMeetingController);
router.get('/:id/full', getMeetingWithFinancialDataController);
router.post("/calendar", createMeeting);
router.post("/dashboard", createMeetingController);
router.get("/tomorrow", getMeetingsForTomorrowController);
router.post("/", createMeeting);
router.post("/createNewMeeting", createNewMeeting);
router.patch("/:id", updateMeetingController);
router.get("/:id", getMeetingByIdHandler);
router.delete("/:id", deleteMeetingController);
export default router;
