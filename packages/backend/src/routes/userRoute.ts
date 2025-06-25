import express from 'express';
import { updateSettings } from '../controllers/userController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = express.Router();

router.post('/settings', authenticateToken, updateSettings);

export default router;
