import express, { Request, Response } from "express";
import { getMeetingsByDay, getMeetingsByMonth } from "../controllers/CalendarController";
const router = express.Router();


router.get('/day', getMeetingsByDay);
router.get('/month', getMeetingsByMonth);

export default router;