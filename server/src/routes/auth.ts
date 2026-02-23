import { Router } from 'express';
import { register, login, refreshToken, logout, getUserById } from '../controllers/authController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);
router.post('/logout', logout);
router.get('/user/:id', authenticate, getUserById);

export default router;
