import { Router } from 'express';
import {getAllMentors} from '../controllers/admindashboardController';
import {getAllFamilies} from '../controllers/admindashboardController';

const router = Router();

router.get('/mentors', getAllMentors);
router.get('/families', getAllFamilies);

export default router;