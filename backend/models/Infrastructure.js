import mongoose from "mongoose";

const infrastructureSchema = new mongoose.Schema({
  // Établissements scolaires
  ecolesPrimaires: {
    type: Number,
    required: true,
    default: 0
  },
  cem: {
    type: Number,
    required: true,
    default: 0
  },
  lycees: {
    type: Number,
    required: true,
    default: 0
  },
  
  // Infrastructures sanitaires
  casesSante: {
    type: Number,
    required: true,
    default: 0
  },
  
  // Infrastructures commerciales
  marches: {
    type: Number,
    required: true,
    default: 0
  },
  
  // Icônes personnalisables
  icones: {
    ecolesPrimaires: { type: String, default: "fas fa-school" },
    cem: { type: String, default: "fas fa-chalkboard-user" },
    lycees: { type: String, default: "fas fa-graduation-cap" },
    casesSante: { type: String, default: "fas fa-hospital-user" },
    marches: { type: String, default: "fas fa-store" }
  },
  
  // Métadonnées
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

export default mongoose.model("Infrastructure", infrastructureSchema);