import mongoose from "mongoose";

const candidatureSchema = new mongoose.Schema(
  {
    // Informations personnelles
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    email: { type: String, required: true },
    telephone: { type: String, required: true },
    dateNaissance: { type: Date, required: true },
    lieuNaissance: { type: String, required: true },
    
    // Études
    niveauEtude: { type: String, required: true },
    etablissement: { type: String, required: true },
    specialite: { type: String, required: true },
    anneeEtude: { type: String, required: true },
    
    // Stage
    stageSouhaite: { type: String, required: true },
    dureeSouhaitee: { type: String, required: true },
    dateDebutSouhaitee: { type: Date, required: true },
    
    // Documents (chemins des fichiers uploadés)
    cv: { type: String, required: true },           // Chemin du fichier CV
    lettreMotivation: { type: String, required: true }, // Chemin de la lettre
    convention: { type: String, default: "" },       // Optionnel
    
    // Message
    message: { type: String, default: "" },
    
    // Suivi
    statut: {
      type: String,
      enum: ["en_attente", "en_cours", "validee", "refusee"],
      default: "en_attente",
    },
    dateTraitement: { type: Date },
    commentaireAdmin: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Candidature", candidatureSchema);