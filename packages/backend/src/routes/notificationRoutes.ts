import { Router } from 'express';
import { getNotifications, createNotification, deleteNotification, updateNotification } from '../controllers/notificationController';
import { validateRequest } from '../middlewares/validateRequest';
import { authMiddleware } from '../middlewares/authMiddleware';

const router: Router = Router();

router.use(authMiddleware);

router.get(
  '/',
  validateRequest(['user_id'], 'query'),
  getNotifications
);

router.post(
  '/',
  validateRequest(['user_id', 'type', 'content', 'date_time'], 'body'),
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