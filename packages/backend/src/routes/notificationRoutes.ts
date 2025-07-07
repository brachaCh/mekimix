import express from 'express';
import { getNotifications, createNotification } from '../controllers/notificationController';
import { validateRequest } from '../middlewares/validateRequest';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.use(authMiddleware);

router.get(
  '/notifications',
  validateRequest(['userId'], 'query'),
  getNotifications
);

router.post(
  '/notifications',
  validateRequest(['userId', 'type', 'content', 'dateTime'], 'body'),
  createNotification
);

export default router;