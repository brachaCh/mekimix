import express, { Request, Response } from "express";
import { createMeeting, deleteMeeting, getMeetingsByDay, getMeetingsByMonth, updateMeeting } from "../controllers/calendarController";
import { Router } from 'express';
import { validateRequest } from "../middlewares/validateRequest";
import { authMiddleware } from "../middlewares/authMiddleware";

const router: Router = Router();

router.use(authMiddleware);
router.get('/day', validateRequest(['mentorId','date'], 'query'), getMeetingsByDay);
router.get('/month',  validateRequest(['mentorId','month'], 'query'), getMeetingsByMonth);
router.post('/',createMeeting);
router.patch("/:id", updateMeeting);
router.delete("/:id", deleteMeeting);




export default router;
