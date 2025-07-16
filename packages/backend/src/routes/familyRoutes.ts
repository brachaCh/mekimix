import {Router} from 'express';
import { getFamilyProfile } from '../controllers/familyController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { getFinancialSummary } from '../controllers/familyController'

const router:Router = Router();

router.get('/families/:id',authMiddleware, getFamilyProfile);
router.get('/:id/financial-summary', getFinancialSummary);
router.get('/:id',authMiddleware, getFamilyProfile);

export default router;

