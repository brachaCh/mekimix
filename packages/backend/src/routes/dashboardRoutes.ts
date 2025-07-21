import { Router } from 'express';
import { getMentorDashboardData } from '../controllers/dashboardController';

const router: Router = Router();

router.get('/mentor', getMentorDashboardData);

export default router;
