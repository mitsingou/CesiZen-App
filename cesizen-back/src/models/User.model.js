const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, "Nom obligatoire"],
      trim: true,
      maxlength: [50, "Nom trop long"],
    },
    prenom: {
      type: String,
      required: [true, "Prénom obligatoire"],
      trim: true,
      maxlength: [50, "prénom trop long"],
    },
    email: {
      type: String,
      required: [true, "Email obligatoire"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Email invalide"],
      index: true,
    },
    dateNaissance: {
      type: Date,
      required: [true, "Date de naissance obligatoire"],
    },
    motDePasse: {
      type: String,
      required: [true, "Mot de passe obligatoire"],
      minlength: [12, "Mot de passe trop court"],
      select: false,
    },
    consentement: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      enum: ["visiteur", "utilisateur", "admin"],
      default: "utilisateur",
    },
    actif: {
      type: Boolean,
      default: true,
    },
    photo: {
      type: String,
      default: null,
    },
  },
  { timestamps: { createdAt: "creeLe", updatedAt: "misÀJourLe" } },
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("motDePasse")) return next();
  const salt = await bcrypt.genSalt(12);
  this.motDePasse = await bcrypt.hash(this.motDePasse, salt);
  next();
});

userSchema.methods.comparePassword = async function (motDePasse) {
  return await bcrypt.compare(motDePasse, this.motDePasse);
};

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.motDePasse;
  (userSchema.id = userSchema._id), delete obj._id;
  delete obj.__v;
  return user;
};

// Index pour perf/queries admin (R7)
userSchema.index({ email: 1, actif: 1 });
userSchema.index({ role: 1, actif: 1 });
