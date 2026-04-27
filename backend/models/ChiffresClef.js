import mongoose from "mongoose";

const chiffresClefSchema = new mongoose.Schema({
  habitants: {
    type: Number,
    required: true,
    default: 28500
  },
  superficie: {
    type: Number,
    required: true,
    default: 560
  },
  villages: {
    type: Number,
    required: true,
    default: 12
  },
  projetsRealises: {
    type: Number,
    required: true,
    default: 15
  },
  icones: {
    habitants: { type: String, default: "fas fa-users" },
    superficie: { type: String, default: "fas fa-water" },
    villages: { type: String, default: "fas fa-tree" },
    projetsRealises: { type: String, default: "fas fa-hard-hat" }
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

export default mongoose.model("ChiffresClef", chiffresClefSchema);