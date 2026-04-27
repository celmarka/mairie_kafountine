import mongoose from "mongoose";

const newsletterSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    estActif: {
      type: Boolean,
      default: true,
    },
    dateDesabonnement: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Newsletter", newsletterSchema);