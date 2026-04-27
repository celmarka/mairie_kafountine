import mongoose from "mongoose";

const galerieSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      required: true,
    },
    categorie: {
      type: String,
      enum: ["evenements","economie", "travaux", "citoyennete", "formations","politique","peche","agriculture","environnement", "culture","sante","education", "sport", "autre"],
      default: "evenements",
    },
    datePrise: {
      type: Date,
      default: Date.now,
    },
    auteur: {
      type: String,
      default: "Mairie de Kafountine",
    },
    likes: {
      type: Number,
      default: 0,
    },
    telechargements: {
      type: Number,
      default: 0,
    },
    estActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Incrémenter les likes
galerieSchema.methods.incrementerLikes = async function () {
  this.likes += 1;
  await this.save();
  return this.likes;
};

// Incrémenter les téléchargements
galerieSchema.methods.incrementerTelechargements = async function () {
  this.telechargements += 1;
  await this.save();
  return this.telechargements;
};

export default mongoose.model("Galerie", galerieSchema);