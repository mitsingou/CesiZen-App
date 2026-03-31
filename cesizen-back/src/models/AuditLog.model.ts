// src/models/AuditLog.model.ts
import { Schema, model, Document } from 'mongoose';

export type AuditAction =
  | 'CREATE'
  | 'LOGIN'
  | 'LOGOUT'
  | 'UPDATE'
  | 'DELETE'
  | 'REFRESH_TOKEN'   
  | 'DESACTIVER'      
  | 'REACTIVER'       
  | 'CHANGE_PASSWORD' 
  | 'REGISTER';       

export type AuditResultat = 'Succès' | 'Échec';

interface AuditLogInterface {
  userId: string;
  action: AuditAction;
  details: string;
  resultat: AuditResultat;
  ip: string;
  userAgent: string;
  createdAt: Date;
}

interface AuditLogDocument extends AuditLogInterface, Document {}

const auditLogSchema = new Schema<AuditLogDocument>(
  {
    userId:    { type: String, required: true, index: true },
    action:    {
      type: String,
      required: true,
      enum: [
        'CREATE',
        'LOGIN',
        'LOGOUT',
        'UPDATE',
        'DELETE',
        'REFRESH_TOKEN',
        'DESACTIVER',
        'REACTIVER',
        'CHANGE_PASSWORD',
        'REGISTER',
      ],
    },
    details:   { type: String, required: true },
    resultat:  { type: String, required: true, enum: ['Succès', 'Échec'] },
    ip:        { type: String, required: true },
    userAgent: { type: String, required: true },
  },
  { timestamps: true }
);

const AuditLog = model<AuditLogDocument>('AuditLog', auditLogSchema);

export default AuditLog;
export type { AuditLogDocument, AuditLogInterface };