import express, { Request, Response } from "express";
import { getEventByDay, getEventByMonth } from "../controllers/CalendarController";
const router = express.Router();


router.get('/day', getEventByDay);
router.get('/month', getEventByMonth);

export default router;