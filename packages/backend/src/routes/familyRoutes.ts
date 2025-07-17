import express from 'express';
import {
  getAllFamilies,
  getFamilyProfile,
  updateFamilyStatus,
} from '../controllers/familyController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', getAllFamilies);

router.get('/families/:id',authMiddleware, getFamilyProfile);

router.patch('/:id/status', updateFamilyStatus);

export default router;
