import { Router } from 'express';
import { getMeetingsByDay, getMeetingsByMonth } from "../controllers/calendarController1"
import { validateRequest } from "../middlewares/validateRequest";
import { authMiddleware } from "../middlewares/authMiddleware";

const router: Router = Router();

router.use(authMiddleware);
router.get('/day', validateRequest(['mentorId','date'], 'query'), getMeetingsByDay);
router.get('/month',  validateRequest(['mentorId','month'], 'query'), getMeetingsByMonth);

export default router;
