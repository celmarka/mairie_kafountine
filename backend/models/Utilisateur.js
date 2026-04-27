import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const utilisateurSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    motDePasse: {
      type: String,
      required: true,
    },
    nom: {
      type: String,
      default: "",
    },
    prenom: {
      type: String,
      default: "",
    },
    role: {
      type: String,
      enum: ["super_admin", "admin"],
      default: "admin",
    },
    estActif: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Hacher le mot de passe avant sauvegarde
utilisateurSchema.pre("save", async function (next) {
  if (!this.isModified("motDePasse")) return next();
  const salt = await bcrypt.genSalt(10);
  this.motDePasse = await bcrypt.hash(this.motDePasse, salt);
  next();
});

// Méthode pour comparer les mots de passe
utilisateurSchema.methods.comparerMotDePasse = async function (motDePasse) {
  return await bcrypt.compare(motDePasse, this.motDePasse);
};

export default mongoose.model("Utilisateur", utilisateurSchema);