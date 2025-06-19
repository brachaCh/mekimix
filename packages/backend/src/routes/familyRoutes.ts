import express from 'express';
import { getFamilyProfile } from '../controllers/familyController';

const router = express.Router();

router.get('/family/:id', getFamilyProfile);

export default router;
