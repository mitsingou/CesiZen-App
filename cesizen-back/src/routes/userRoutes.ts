// src/routes/userRoutes.ts
import { Router } from 'express';
import mongoose from 'mongoose';
import User from '../models/User.model';
import {
  verifyToken,
  requireAdmin,
  requireAuth,
  generateToken,
  AuthRequest,
  loginLimiter,
  apiLimiter,
} from '../middleware/auth';

const router = Router();

//  LOGIN - Route publique
router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    if (!email || !motDePasse) {
      return res.status(400).json({ erreur: 'Email et mot de passe requis' });
    }

    const user = await User.findOne({ email })
      .select('+motDePasse +historiqueMotsDePasse');

    if (!user) {
      return res.status(401).json({ erreur: 'Email ou mot de passe incorrect' });
    }

    if (!user.actif) {
      return res.status(401).json({
        erreur: 'Compte désactivé. Contactez l\'administrateur (R8).',
      });
    }

    const isPasswordValid = await user.comparePassword(motDePasse);

    if (!isPasswordValid) {
      return res.status(401).json({ erreur: 'Email ou mot de passe incorrect' });
    }

    const token = generateToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    res.json({
      message: 'Connexion réussie',
      token,
      user: {
        id: user._id,
        email: user.email,
        nom: user.nom,
        prenom: user.prenom,
        role: user.role,
        actif: user.actif,
        photo: user.photo,
        consentement: user.consentement,
        createdAt: user.createdAt,
      },
      expiresIn: '1h',
    });
  } catch (error) {
    console.error('❌ Erreur login:', error);
    res.status(500).json({
      erreur: 'Erreur serveur lors de la connexion',
      details: process.env.NODE_ENV === 'development' && error instanceof Error
        ? error.message
        : undefined,
    });
  }
});

//  LOGOUT - Route protégée
router.post('/logout', verifyToken, requireAuth, (req: AuthRequest, res) => {
  res.json({
    message: 'Déconnexion réussie (R1)',
    timestamp: new Date().toISOString(),
  });
});

//  REFRESH TOKEN
router.post('/refresh', verifyToken, requireAuth, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.user?.id);

    if (!user) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }

    if (!user.actif) {
      return res.status(401).json({ erreur: 'Compte désactivé (R8)' });
    }

    const newToken = generateToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    res.json({
      success: true,
      message: 'Token rafraîchi avec succès (R3)',
      token: newToken,
      expiresIn: '1h',
    });
  } catch (error) {
    console.error('❌ Erreur refresh:', error);
    res.status(500).json({ erreur: 'Erreur lors du rafraîchissement du token' });
  }
});

//  RÉCUPÉRER SON PROFIL
router.get('/me', verifyToken, requireAuth, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.user?.id)
      .select('-motDePasse -resetToken -resetTokenExpiry -historiqueMotsDePasse');

    if (!user) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('❌ Erreur récupération profil:', error);
    res.status(500).json({ erreur: 'Erreur lors de la récupération du profil' });
  }
});

//  METTRE À JOUR SON PROFIL
router.patch('/me', verifyToken, requireAuth, async (req: AuthRequest, res) => {
  try {
    const updates = req.body;
    const allowedUpdates = ['nom', 'prenom', 'photo', 'preferences'];

    const filteredUpdates = Object.keys(updates)
      .filter((key) => allowedUpdates.includes(key))
      .reduce((obj, key) => {
        obj[key] = updates[key];
        return obj;
      }, {} as Record<string, unknown>);

    if (Object.keys(filteredUpdates).length === 0) {
      return res.status(400).json({ erreur: 'Aucun champ valide à mettre à jour' });
    }

    const user = await User.findByIdAndUpdate(
      req.user?.id,
      filteredUpdates,
      { new: true, runValidators: true }
    ).select('-motDePasse -resetToken -resetTokenExpiry -historiqueMotsDePasse');

    if (!user) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }

    res.json({
      success: true,
      message: 'Profil mis à jour avec succès',
      user,
    });
  } catch (error) {
    console.error('❌ Erreur mise à jour profil:', error);
    res.status(500).json({ erreur: 'Erreur lors de la mise à jour du profil' });
  }
});

//  CHANGER LE MOT DE PASSE
router.patch('/me/password', verifyToken, requireAuth, async (req: AuthRequest, res) => {
  try {
    const { ancienMotDePasse, nouveauMotDePasse } = req.body;

    if (!ancienMotDePasse || !nouveauMotDePasse) {
      return res.status(400).json({ erreur: 'Ancien et nouveau mot de passe requis' });
    }

    if (nouveauMotDePasse.length < 12) {
      return res.status(400).json({
        erreur: 'Le nouveau mot de passe doit contenir au moins 12 caractères (R2)',
      });
    }

    const user = await User.findById(req.user?.id)
      .select('+motDePasse +historiqueMotsDePasse');

    if (!user) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }

    const isPasswordValid = await user.comparePassword(ancienMotDePasse);

    if (!isPasswordValid) {
      return res.status(401).json({ erreur: 'Ancien mot de passe incorrect' });
    }

    user.motDePasse = nouveauMotDePasse;
    await user.save();

    res.json({
      success: true,
      message: 'Mot de passe changé avec succès (R5)',
    });
  } catch (error) {
    console.error('❌ Erreur changement mot de passe:', error);

    if (error instanceof Error && error.message.includes('utilisé récemment')) {
      return res.status(400).json({
        erreur: 'Ce mot de passe a déjà été utilisé récemment (R5)',
      });
    }

    res.status(500).json({ erreur: 'Erreur lors du changement de mot de passe' });
  }
});

//  SUPPRIMER SON COMPTE (soft-delete)
router.delete('/me', verifyToken, requireAuth, async (req: AuthRequest, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user?.id,
      { actif: false },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }

    res.json({
      success: true,
      message: 'Votre compte a été désactivé avec succès (R8)',
    });
  } catch (error) {
    console.error('❌ Erreur suppression compte:', error);
    res.status(500).json({ erreur: 'Erreur lors de la suppression du compte' });
  }
});

//  LISTER TOUS LES UTILISATEURS - Admin seulement
router.get('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const users = await User.find({ actif: true })
      .select('-motDePasse -resetToken -resetTokenExpiry -historiqueMotsDePasse')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error('❌ Erreur récupération users:', error);
    res.status(500).json({ erreur: 'Erreur lors de la récupération des utilisateurs' });
  }
});

//  CRÉER UN UTILISATEUR - Admin seulement
router.post('/register', verifyToken, requireAdmin, async (req, res) => {
  try {
    const {
      nom,
      prenom,
      email,
      motDePasse,
      dateNaissance,
      consentement,
      role,
      photo,
      preferences,
    } = req.body;

    if (!nom || !prenom || !email || !motDePasse || !dateNaissance) {
      return res.status(400).json({
        erreur: 'Tous les champs requis doivent être fournis: nom, prénom, email, mot de passe, date de naissance',
      });
    }

    const birthDate = new Date(dateNaissance);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    if (age < 18) {
      return res.status(400).json({ erreur: 'Vous devez avoir au moins 18 ans (R15)' });
    }

    if (!consentement) {
      return res.status(400).json({ erreur: 'Le consentement RGPD est requis' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ erreur: 'Un utilisateur avec cet email existe déjà' });
    }

    if (motDePasse.length < 12) {
      return res.status(400).json({
        erreur: 'Le mot de passe doit contenir au moins 12 caractères (R2)',
      });
    }

    const user = await User.create({
      nom,
      prenom,
      email,
      motDePasse,
      dateNaissance: new Date(dateNaissance),
      consentement,
      role: role || 'utilisateur',
      photo: photo || null,
      preferences: preferences || {},
      actif: true,
    });

    res.status(201).json({
      success: true,
      message: 'Utilisateur créé avec succès',
      user: {
        id: user._id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        actif: user.actif,
        photo: user.photo,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('❌ Erreur création utilisateur:', error);

    if (error instanceof Error && error.message.includes('Ce mot de passe a été utilisé récemment')) {
      return res.status(400).json({
        erreur: 'Ce mot de passe a déjà été utilisé récemment (R5)',
      });
    }

    res.status(500).json({
      erreur: 'Erreur lors de la création',
      details: process.env.NODE_ENV === 'development' && error instanceof Error
        ? error.message
        : undefined,
    });
  }
});

//  DÉSACTIVER UN UTILISATEUR - Admin seulement
router.patch('/:id/desactiver', verifyToken, requireAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ erreur: 'ID utilisateur invalide' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { actif: false },
      { new: true, runValidators: true }
    ).select('-motDePasse -resetToken -resetTokenExpiry -historiqueMotsDePasse');

    if (!user) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }

    res.json({
      success: true,
      message: 'Compte désactivé avec succès (R8)',
      user,
    });
  } catch (error) {
    console.error('❌ Erreur désactivation:', error);
    res.status(500).json({ erreur: 'Erreur lors de la désactivation' });
  }
});

//  RÉACTIVER UN UTILISATEUR - Admin seulement
router.patch('/:id/reactiver', verifyToken, requireAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ erreur: 'ID utilisateur invalide' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { actif: true },
      { new: true, runValidators: true }
    ).select('-motDePasse -resetToken -resetTokenExpiry -historiqueMotsDePasse');

    if (!user) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }

    res.json({
      success: true,
      message: 'Compte réactivé avec succès (R8)',
      user,
    });
  } catch (error) {
    console.error('❌ Erreur réactivation:', error);
    res.status(500).json({ erreur: 'Erreur lors de la réactivation' });
  }
});

//  RÉCUPÉRER UN UTILISATEUR PAR ID
router.get('/:id', verifyToken, requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ erreur: 'ID utilisateur invalide' });
    }

    const user = await User.findById(req.params.id)
      .select('-motDePasse -resetToken -resetTokenExpiry -historiqueMotsDePasse');

    if (!user) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }

    if (req.user?.role !== 'admin' && req.user?.id !== req.params.id) {
      return res.status(403).json({ erreur: 'Accès non autorisé' });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('❌ Erreur récupération user:', error);
    res.status(500).json({ erreur: 'Erreur lors de la récupération' });
  }
});

export default router;
