import express from 'express';
import { getFamilyProfile } from '../controllers/familyController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/family/:id',authenticateToken, getFamilyProfile);

export default router;
