import express from 'express';
import {
  getAllFamilies,
  updateFamilyStatus,
  getFamilyProfile,
  updateFamily,
  deleteFamily,
  createFamilyProfile
} from '../controllers/familyController';
import { Router } from 'express';
import { authMiddleware, authorizeRoles, } from '../middlewares/authMiddleware';
import { getFinancialSummary, getFamiliesMetThisMonth } from '../controllers/familyController';

const router: Router = Router();

router.get('/', getAllFamilies);
router.get('/met-this-month', getFamiliesMetThisMonth);
router.get('/families/:id', authMiddleware, getFamilyProfile);
router.get('/:id/financial-summary', getFinancialSummary);
router.get('/:id', authMiddleware, getFamilyProfile);
router.post('/', authMiddleware, authorizeRoles('mentor'), createFamilyProfile)

router.patch('/:id/status', updateFamilyStatus);

export default router;
