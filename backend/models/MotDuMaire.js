import mongoose from "mongoose";

const motDuMaireSchema = new mongoose.Schema({
  photo: {
    type: String,
    default: ""
  },
  prenom: {
    type: String,
    required: true,
    default: "Abdoulaye"
  },
  nom: {
    type: String,
    required: true,
    default: "Diop"
  },
  slogan: {
    type: String,
    required: true,
    default: "Ensemble, cultivons l'avenir de Kafountine"
  },
  sesMots: {
    type: String,
    required: true,
    default: "Notre commune, bénie par une nature généreuse et bordée par l'océan, est une terre d'espoir et de développement. Avec votre participation active et notre engagement commun, nous ferons de Kafountine un modèle de transparence, de progrès et de paix en Casamance."
  },
  fonction: {
    type: String,
    default: "Maire de Kafountine"
  },
  isActive: {
    type: Boolean,
    default: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, {
  timestamps: true
});

export default mongoose.model("MotDuMaire", motDuMaireSchema);