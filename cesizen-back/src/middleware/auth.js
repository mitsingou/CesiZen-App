const jwt = require('jsonwebtoken');
const User = require('../models/User.model');

exports.protect = async (req, res, next) => {
    try {
        let token;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ error: 'Non autorisé, token manquant' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select('+actif');
        if (!user || !user.actif ) {
            return res.status(403).json({ error: 'Compte désactivé' });
        }

        const now = Date.now() / 1000;
        if (decoded.exp < now) {
            return res.status(401).json({ error: 'Token expiré' });
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Token invalide' });
    } 
};

exports.admin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Accès réservé aux administrateurs' });
    }
    next();
};

exports.rateLimit = (options = { max: 100, windowMs: 15 * 60 * 1000 }) => { // 100 req/15min
    const requests = new Map();
    return (req, res, next) => {
        const ip = req.ip || req.connection.remoteAddress;
        const now = Date.now();
        const windowStart = now - options.windowMs;
        
        if (!requests.has(ip)) requests.set(ip, []);
        
        // Nettoie anciennes req
        requests.set(ip, requests.get(ip).filter(time => time > windowStart));
        
        if (requests.get(ip).length >= options.max) {
            return res.status(429).json({ error: 'Trop de requêtes. Réessayez plus tard' });
        }
        
        requests.get(ip).push(now);
        next();
    };
};

// Middleware audit automatique (R9)
exports.audit = (action, details = '') => {
    return async (req, res, next) => {
        try {
            await logAudit(req.user?.id || 'anonyme', action, details || `${req.method} ${req.path}`, 'Début');
            res.on('finish', async () => {
                const result = res.statusCode < 400 ? 'Succès' : 'Échec';
                await logAudit(req.user?.id || 'anonyme', action, details, result);
            });
            next();
        } catch (error) {
            next(error);
        }
    };
};

// Fonction logAudit (utilisable par controllers)
const logAudit = async (userId, action, details, resultat) => {
    // TODO: Modèle AuditLog.create({ userId, action, details, resultat, date: new Date(), ip: req.ip })
    console.log(`AUDIT [${userId}] ${action} [${new Date().toISOString()}]: ${details} → ${resultat}`);
};

module.exports = { protect, admin, rateLimit, audit };

      