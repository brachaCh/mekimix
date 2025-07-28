import { Router } from 'express';
import { login,forgotPassword, resetPassword, handleRefreshToken} from '../controllers/authController';

const router: Router = Router();

router.post('/login',login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post('/refresh', handleRefreshToken);

export default router;
