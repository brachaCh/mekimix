import express from 'express';
import { updateUser } from '../controllers/userController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = express.Router();

router.put('/update-user', authenticateToken, updateUser);

export default router;
