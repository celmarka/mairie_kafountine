import mongoose from "mongoose";

const projetSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    dateDebut: {
      type: Date,
      required: true,
    },
    dateFin: {
      type: Date,
      required: true,
    },
    categorie: {
      type: String,
      enum: ["Infrastructure", "Hydraulique", "Éducation", "Santé", "Agriculture", "Urbanisme", "Autre"],
      default: "Autre",
    },
    statut: {
      type: String,
      enum: ["a_venir", "en_cours", "termine"],
      default: "a_venir",
    },
    avancement: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    localisation: {
      type: String,
      required: true,
    },
    image: {
      type: String,  // Stockera le chemin de l'image
      default: "",
    },
    actes: [
      {
        titre: { type: String, required: true },
        description: { type: String },
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Projet", projetSchema);