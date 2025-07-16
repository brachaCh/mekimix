import express from 'express';
import {
  getFamilyProfile,
  updateFamily,
  deleteFamily,
} from '../controllers/familyController';
import {
  authMiddleware,
  authorizeRoles,
} from '../middlewares/authMiddleware';
import {Router} from 'express';
import { getFamilyProfile } from '../controllers/familyController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router:Router = Router();

router.get('/family/:id', authMiddleware, getFamilyProfile);

router.put('/family/:id', authMiddleware, authorizeRoles('mentor', 'admin'), updateFamily);

router.delete('/family/:id', authMiddleware, authorizeRoles('admin'), deleteFamily);
router.get('/:id',authMiddleware, getFamilyProfile);

export default router;