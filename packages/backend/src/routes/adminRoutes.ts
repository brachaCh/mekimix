import { Router } from 'express';
import {getAllMentors,getAllFamilies, updateMentorStatus} from '../controllers/adminController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router: Router = Router();

router.get('/mentors', getAllMentors);
router.get('/families', getAllFamilies);
router.put('/mentors/:id/status', authMiddleware, updateMentorStatus);

export default router;