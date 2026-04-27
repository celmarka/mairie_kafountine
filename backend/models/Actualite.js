import mongoose from "mongoose";

const actualiteSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: true,
      trim: true,
    },
    contenu: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    categorie: {
      type: String,
      enum: ["Evenement", "Travaux", "Citoyennete", "Politique", "Formation","Education", "Agriculture","Peche","Environnement", "Culture","Sante","Social", "Sport"],
      default: "Evenement",
    },
    vues: {
      type: Number,
      default: 0,
    },
    // Image (upload local)
    image: {
      type: String,
      default: "",
    },
    // Vidéo (lien YouTube/Vimeo)
    videoUrl: {
      type: String,
      default: "",
    },
    // Type de média principal
    typeMedia: {
      type: String,
      enum: ["image", "video"],
      default: "image",
    },
    auteur: {
      type: String,
      default: "Service Communication",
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

// Incrémenter les vues
actualiteSchema.methods.incrementerVues = async function () {
  this.vues += 1;
  await this.save();
  return this.vues;
};

export default mongoose.model("Actualite", actualiteSchema);