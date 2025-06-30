import express from 'express';
import { updateUser, getUserById } from '../controllers/userController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = express.Router();

// עדכון משתמש
router.put('/update-user', authenticateToken, updateUser);

// ✅ חדש: קבלת משתמש לפי מזהה
router.get('/:id', authenticateToken, getUserById);

export default router;
