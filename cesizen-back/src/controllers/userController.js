const User = require('../models/User.model');
const bcrypt = require('bcrypt');

exports.register = async (req, res) => {
    try {
        const { nom, prenom, email, dateNaissance, motDePasse, consentement } = req.body;

         if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/.test(motDePasse)) {
            return res.status(400).json({ error: 'Mot de passe doit comporter au moins 12 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.' });
        }

        if (!consentement) {
            return res.status(400).json({ error: 'Le consentement est requis pour s\'inscrire.' });
        }

        if(new Date(dateNaissance) > new Date()) {
            return res.status(400).json({ error: 'Vous devez avoir au moins  18 ans.' });
        }

        if(!email|| !/\S+@\S+\.\S+/.test(email)) {
            return res.status(400).json({ error: 'Email invalide.' });
        }

        const verifUser = await User.findOne({ email });
        if (verifUser) {
            return res.status(400).json({ error: 'Email déjà utilisé.' });
        }

        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(motDePasse, salt);

        const user = new User({
            nom,
            prenom,
            email,
            dateNaissance: new Date(dateNaissance),
            motDePasse: hashedPassword,
            consentement,
            role: 'utilisateur',
            actif: true,
            creeLe: new Date(),
            misÀJourLe: new Date()
        });
        await user.save();

        await logAudit(user.id,  'CREATE', 'Inscription utilisateur', 'Succès');

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
        res.status(201).json({ token, user: { id: user._id, nom: user.nom, prenom: user.prenom, email: user.email, role: user.role } });


    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, motDePasse } = req.body;
       if (!email || !motDePasse) {
            return res.status(400).json({ error: 'l\'Email et le mot de passe sont requis.' });
        }

        const user = await User.findOne({ email }).select('+motDePasse');
        
        if (!user || !await user.comparePassword(motDePasse, user.motDePasse)) {
            return res.status(401).json({ error: 'identifiants invalides' });
        }

        if (!user.actif) {
            return res.status(403).json({ error: 'Compte désactivé' });
        }   

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
        res.status(200).json({ token, user: { id: user._id, nom: user.nom, prenom: user.prenom, email: user.email, role: user.role } });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const logAudit = async (userId, action, details, resultat) => {
    console.log(`[AUDIT] User: ${userId}, Action: ${action}, Details: ${details}, Result: ${resultat}, Timestamp: ${new Date().toISOString()}`);
};


exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-motDePasse');
        if (!user) {
            return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }
        res.status(200).json({ user });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const updates = req.body;
        const allowedUpdates = ['prenom', 'photo', 'preferences', 'dateNaissance']; // R4: Champs modifiables
        const updateData = {};
        allowedUpdates.forEach(field => {
            if (updates[field] !== undefined) updateData[field] = updates[field];
        });

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({ error: 'Aucun champ valide à mettre à jour' });
        }

        const user = await User.findByIdAndUpdate(
            req.user.id, 
            { ...updateData, misJourLe: new Date() }, 
            { new: true, runValidators: true }
        ).select('-motDePasse');

        // Audit R9
        await logAudit(req.user.id, 'UPDATE', `Màj profil: ${Object.keys(updateData).join(',')}`, 'Succès');

        res.json({ 
            message: 'Profil mis à jour', 
            user: { 
                id: user._id, 
                nom: user.nom,
                prenom: user.prenom,
                email: user.email,
                photo: user.photo 
            } 
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

