import express from "express";
import { getPreviousMeetings, getAllMeetingsController,updateMeetingController,createNewMeeting,getMeetingByIdController,getMeetingWithFinancialDataController,getMeetingByIdHandler,deleteMeetingController,sendEmailMeetingController} from "../controllers/meetingController";
// import  {createMeeting}  from "../controllers/calendarController";

const router = express.Router();

router.get("/", getPreviousMeetings);
router.get("/all", getAllMeetingsController);
router.get("/:id", getMeetingByIdController);
router.get('/:id/full', getMeetingWithFinancialDataController);
// router.post("/", createMeeting);
router.post('/createNewMeeting', createNewMeeting);
router.patch("/:id", updateMeetingController);
router.get('/:id', getMeetingByIdHandler);
router.delete("/:id", deleteMeetingController);
router.post('/sendEmailMeeting/:id', sendEmailMeetingController);
export default router;