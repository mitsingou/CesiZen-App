// src/models/User.model.ts - VERSION COMPLÈTE CORRIGÉE
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const { Schema, model, models } = mongoose;


// INTERFACES


export interface UserInterface {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  photo?: string | null;
  role: 'visiteur' | 'utilisateur' | 'admin';
  actif: boolean;
  consentement: boolean;
  preferences?: Record<string, any>;
  dateNaissance: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserDocument extends mongoose.Document {
  nom: string;
  prenom: string;
  email: string;
  photo?: string | null;
  role: 'visiteur' | 'utilisateur' | 'admin';
  actif: boolean;
  consentement: boolean;
  preferences?: Record<string, any>;
  dateNaissance: Date;
  motDePasse: string;
  resetToken?: string;
  resetTokenExpiry?: Date;
  historiqueMotsDePasse?: string[];
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}


// SCHEMA


const userSchema = new Schema<UserDocument>(
  {
    nom:     { type: String, required: true, trim: true, maxlength: 50 },
    prenom:  { type: String, required: true, trim: true, maxlength: 50 },
    email: {
      type: String,
      required: true,
      unique: true,        // ✅ unique ici = index unique, pas besoin de schema.index({ email: 1 })
      lowercase: true,
      trim: true,
      match: [/^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/, 'Email invalide R2'],
    },
    photo:        { type: String, default: null },
    role: {
      type: String,
      enum: ['visiteur', 'utilisateur', 'admin'],
      default: 'utilisateur',
    },
    actif:        { type: Boolean, default: true },         // R8 soft-delete
    consentement: { type: Boolean, required: true },        // RGPD
    preferences:  { type: mongoose.Schema.Types.Mixed, default: {} },
    dateNaissance:{ type: Date, required: true },           // R15 âge 18+
    motDePasse: {
      type: String,
      required: true,
      minlength: 12,
      select: false,                                        // jamais exposé
    },
    resetToken:       { type: String,   select: false },
    resetTokenExpiry: { type: Date,     select: false },
    historiqueMotsDePasse: { type: [String], default: [], select: false },
  },
  {
    timestamps: true,                                       // ✅ createdAt + updatedAt auto
    toJSON: {
      virtuals: true,
      transform: function (_doc: any, ret: any) {
        ret.id = ret._id ? ret._id.toString() : undefined;
        delete ret._id;
        delete ret.__v;
        delete ret.motDePasse;
        delete ret.resetToken;
        delete ret.resetTokenExpiry;
        delete ret.historiqueMotsDePasse;
        return ret;
      },
    },
    toObject: {
      virtuals: true,
      transform: function (_doc: any, ret: any) {
        ret.id = ret._id ? ret._id.toString() : undefined;
        delete ret._id;
        delete ret.__v;
        delete ret.motDePasse;
        delete ret.resetToken;
        delete ret.resetTokenExpiry;
        delete ret.historiqueMotsDePasse;
        return ret;
      },
    },
  }
);


// HOOK PRE-SAVE : HASH + HISTORIQUE R5


userSchema.pre('save', function (next) {
  if (!this.isModified('motDePasse') || !this.motDePasse) {
    return next();
  }

  const historique = this.historiqueMotsDePasse || [];

  // R5 : vérifier l'historique avec bcrypt.compareSync (mot clair vs hash)
  for (const ancienHash of historique) {
    if (bcrypt.compareSync(this.motDePasse, ancienHash)) {
      return next(new Error('Ce mot de passe a été utilisé récemment (R5)') as any);
    }
  }

  // Hash bcrypt 12 rounds
  const hash = bcrypt.hashSync(this.motDePasse, 12);
  this.motDePasse = hash;

  // Garder 5 derniers hashes
  this.historiqueMotsDePasse = [hash, ...historique].slice(0, 5);

  next();
});


// MÉTHODE LOGIN R3


userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.motDePasse);
};





userSchema.index({ role: 1, actif: 1 });             // filtre liste admin
userSchema.index({ actif: -1, createdAt: -1 });      // tri par date


// EXPORT


const User = models.User || model<UserDocument>('User', userSchema);

export default User;