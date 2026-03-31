// src/utils/audit.ts
import { Request } from 'express';
import AuditLog from '../models/AuditLog.model';
import { AuditAction, AuditResultat } from '../models/AuditLog.model';

interface AuditParams {
  userId:   string;
  action:   AuditAction;
  details:  string;
  resultat: AuditResultat;
  req:      Request;
}

export const logAudit = async ({
  userId,
  action,
  details,
  resultat,
  req,
}: AuditParams): Promise<void> => {
  try {
    await AuditLog.create({
      userId,
      action,
      details,
      resultat,
      ip:        req.ip ?? req.socket.remoteAddress ?? 'inconnue',
      userAgent: req.headers['user-agent'] ?? 'inconnu',
    });
  } catch (err) {
    // Ne jamais bloquer la requête principale si l'audit échoue
    console.error('[AUDIT] Échec enregistrement log :', err);
  }
};
