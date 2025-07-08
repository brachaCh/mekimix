import express from 'express';
import { getNotifications, createNotification, deleteNotification, updateNotification } from '../controllers/notificationController';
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

router.put(
  '/:id',
  validateRequest(['id'], 'params'),
  updateNotification
);

router.delete(
  '/:id',
  validateRequest(['id'], 'params'),
  deleteNotification
);

export default router;