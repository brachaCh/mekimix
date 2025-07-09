import express from 'express';
import { getFamilyProfile } from '../controllers/familyController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/families/:id',authMiddleware, getFamilyProfile);

export default router;
