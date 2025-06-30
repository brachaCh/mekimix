import express from 'express';
import { updateUser, getUserById } from '../controllers/userController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = express.Router();

router.put('/update-user', authenticateToken, updateUser);

router.get('/:id', authenticateToken, getUserById);

export default router;
