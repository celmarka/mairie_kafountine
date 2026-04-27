import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    categorie: {
      type: String,
      enum: ["etat_civil", "taxe_communale", "urbanisme", "autre"],
      required: true,
    },
    sousCategorie: {
      type: String,
      enum: [
        // État civil
        "acte_naissance",
        "certificat_residence",
        "certificat_mariage",
        "certificat_deces",
        "extrait_acte",
        // Taxes communales
        "taxe_vehicule",
        "taxe_moto",
        "taxe_pirogue",
        "taxe_commerce",
        "taxe_terrain",
        "patente",
        // Autres
        "autre",
      ],
      default: "autre",
    },
    prix: {
      type: Number,
      required: true,
    },
    dureeTraitement: {
      type: String,
      default: "1 jours",
    },
    documentsRequis: [
      {
        type: String,
      },
    ],
    procedure: [
      {
        etape: { type: Number },
        instruction: { type: String },
      },
    ],
    estActif: {
      type: Boolean,
      default: true,
    },
    // Pour les taxes, taux ou montant fixe
    typeTarif: {
      type: String,
      enum: ["fixe", "variable", "pourcentage"],
      default: "fixe",
    },
    // Formule de calcul (si variable)
    formuleCalcul: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);