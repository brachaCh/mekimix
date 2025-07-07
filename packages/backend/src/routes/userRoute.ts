import express from 'express';
import { updateUser, getUserById } from '../controllers/userController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.put('/update-user', authMiddleware, updateUser);

router.get('/:id', authMiddleware, getUserById);

export default router;
