import express from 'express';
import { getFamilyProfile } from '../controllers/familyController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { getAllFamilies } from '../controllers/familyController';

const router = express.Router();

router.use(authMiddleware);
router.get('/families/:id', getFamilyProfile);
router.get('/', getAllFamilies);

export default router;
