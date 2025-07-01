import express, { Request, Response } from "express";
import { getMeetingsByDay, getMeetingsByMonth,createMeeting } from "../controllers/CalendarController";
const router = express.Router();


router.get('/day', getMeetingsByDay);
router.get('/month', getMeetingsByMonth);
router.post('/meetings', createMeeting);


export default router;;