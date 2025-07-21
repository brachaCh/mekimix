import {Router} from 'express';
import { getFamilyProfile,createFamilyProfile} from '../controllers/familyController';
import { authMiddleware, checkRoleMiddleware } from '../middlewares/authMiddleware';
import { getFinancialSummary } from '../controllers/familyController'

const router:Router = Router();

router.get('/families/:id',authMiddleware, getFamilyProfile);
router.get('/:id/financial-summary', getFinancialSummary);
router.get('/:id',authMiddleware, getFamilyProfile);
router.post('/',authMiddleware,checkRoleMiddleware('mentor'),createFamilyProfile)

export default router;

