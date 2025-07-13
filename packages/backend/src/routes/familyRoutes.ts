import {Router} from 'express';
import { getFamilyProfile } from '../controllers/familyController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router:Router = Router();

router.get('/:id',authMiddleware, getFamilyProfile);

export default router;