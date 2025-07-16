<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> c09c3478be7a01bff7618ec46c8164f2541cc44e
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
<<<<<<< HEAD
=======
import {Router} from 'express';
import { getFamilyProfile } from '../controllers/familyController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { getFinancialSummary } from '../controllers/familyController'
>>>>>>> f2b97a2b44a56e17d77a2aaa4342548cc7eb6b1b

const router:Router = Router();

<<<<<<< HEAD
=======
import {Router} from 'express';
import { getFamilyProfile } from '../controllers/familyController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router:Router = Router();

>>>>>>> c09c3478be7a01bff7618ec46c8164f2541cc44e
router.get('/family/:id', authMiddleware, getFamilyProfile);

router.put('/family/:id', authMiddleware, authorizeRoles('mentor', 'admin'), updateFamily);

router.delete('/family/:id', authMiddleware, authorizeRoles('admin'), deleteFamily);
<<<<<<< HEAD
=======
router.get('/families/:id',authMiddleware, getFamilyProfile);
router.get('/:id/financial-summary', getFinancialSummary);
router.get('/:id',authMiddleware, getFamilyProfile);
>>>>>>> f2b97a2b44a56e17d77a2aaa4342548cc7eb6b1b

export default router;
=======
router.get('/:id',authMiddleware, getFamilyProfile);
>>>>>>> c09c3478be7a01bff7618ec46c8164f2541cc44e

