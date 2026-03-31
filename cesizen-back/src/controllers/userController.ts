// src/controllers/authController.ts
import { Response } from 'express';
import { AuthRequest, generateToken } from '../middleware/auth';
import User from '../models/User.model';
import { logAudit } from '../utils/audit';

//  LOGOUT - R1 + Audit R9
export const logout = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id ?? 'anonyme';
    const email  = req.user?.email ?? 'inconnu';

    await logAudit({
      userId,
      action:   'LOGOUT',
      details:  `Déconnexion - ${email}`,
      resultat: 'Succès',
      req,
    });

    res.status(200).json({
      message: 'Déconnexion réussie (R1)',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ erreur: 'Erreur logout' });
  }
};

//  REFRESH TOKEN - R3 + vérif R8
export const refreshToken = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.id ?? 'anonyme';

    const user = await User.findById(userId)
      .select('-motDePasse -resetToken -resetTokenExpiry -historiqueMotsDePasse');

    if (!user) {
      await logAudit({
        userId,
        action:   'REFRESH_TOKEN',
        details:  'Utilisateur introuvable',
        resultat: 'Échec',
        req,
      });
      res.status(404).json({ erreur: 'Utilisateur introuvable' });
      return;
    }

    if (!user.actif) {
      await logAudit({
        userId,
        action:   'REFRESH_TOKEN',
        details:  'Compte désactivé',
        resultat: 'Échec',
        req,
      });
      res.status(401).json({ erreur: 'Compte désactivé (R8)' });
      return;
    }

    const token = generateToken({
      id:    user._id.toString(),
      email: user.email,
      role:  user.role,
    });

    await logAudit({
      userId,
      action:   'REFRESH_TOKEN',
      details:  `Token renouvelé - ${user.email}`,
      resultat: 'Succès',
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Token rafraîchi avec succès (R3)',
      token,
      user: {
        id:     user._id,
        nom:    user.nom,
        prenom: user.prenom,
        email:  user.email,
        role:   user.role,
        actif:  user.actif,
      },
      expiresIn: '1h',
    });
  } catch (error) {
    console.error('❌ RefreshToken error:', error);
    res.status(500).json({ erreur: 'Erreur renouvellement token' });
  }
};