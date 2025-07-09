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

const router = express.Router();

router.get('/family/:id', authMiddleware, getFamilyProfile);

router.put('/family/:id', authMiddleware, authorizeRoles('mentor', 'admin'), updateFamily);

router.delete('/family/:id', authMiddleware, authorizeRoles('admin'), deleteFamily);

export default router;
