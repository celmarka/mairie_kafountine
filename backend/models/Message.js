import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    email: { type: String, required: true },
    telephone: { type: String, default: "" },
    sujet: { type: String, required: true },
    message: { type: String, required: true },
    estLu: { type: Boolean, default: false },
    dateLecture: { type: Date },
    reponse: { type: String, default: "" },
    dateReponse: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);