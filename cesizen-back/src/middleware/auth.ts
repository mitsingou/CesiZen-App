// src/middleware/auth.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';

export interface AuthRequest extends Request {
  userId?: string;
  user?: {
    id: string;
    email: string;
    role: 'visiteur' | 'utilisateur' | 'admin';
  };
}

interface JwtPayload {
  id: string;
  email: string;
  role: 'visiteur' | 'utilisateur' | 'admin';
}

const JWT_SECRET = process.env.JWT_SECRET || 'CesiZen2026!';
const JWT_EXPIRES_IN = '1h';

export const generateToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export const verifyToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ erreur: 'Token manquant R3' });
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };

    req.userId = decoded.id;

    next();
  } catch (error: any) {
    if (error?.name === 'TokenExpiredError') {
      res.status(401).json({ erreur: 'Token expiré R3' });
      return;
    }

    res.status(403).json({ erreur: 'Token invalide R3' });
  }
};

export const requireAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403).json({ erreur: 'Accès admin requis R6' });
    return;
  }

  next();
};

export const requireAuth = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  if (!req.user) {
    res.status(401).json({ erreur: 'Authentification requise R1' });
    return;
  }

  next();
};

export const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  message: { erreur: 'Trop de requêtes R004', code: 429 },
  standardHeaders: true,
  legacyHeaders: false,
});

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { erreur: 'Trop de tentatives login R004', code: 429 },
  standardHeaders: true,
  legacyHeaders: false,
});
