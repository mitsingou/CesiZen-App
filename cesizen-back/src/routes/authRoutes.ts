import { Router } from 'express';
import { logout, refreshToken } from '../controllers/authController';
import { requireAuth } from '../middleware/auth';

const router = Router();

// POST /api/auth/logout
router.post('/logout', requireAuth, logout);

// POST /api/auth/refresh
router.post('/refresh', requireAuth, refreshToken);

export default router;
