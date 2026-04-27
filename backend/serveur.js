import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./configuration/baseDeDonnees.js";


// Ajouter après les autres routes


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
connectDB();

const app = express();
app.use(cors());
//app.use(express.json());
//AJOUTEZ CES LIGNES POUR AUGMENTER LA LIMITE

app.use(express.json({ limit: '100mb' }));  // Augmente la limite JSON
app.use(express.urlencoded({ limit: '100mb', extended: true }));  // Augmente la limite URL encoded


// Servir les images uploadées
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.send("API Mairie Kafountine OK 🚀");
});

// ROUTES
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import projetRoutes from "./routes/projetRoutes.js";
import actualiteRoutes from "./routes/actualiteRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import galerieRoutes from "./routes/galerieRoutes.js";
import candidatureRoutes from "./routes/candidatureRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import newsletterRoutes from "./routes/newsletterRoutes.js";
import chiffresClefRoutes from "./routes/chiffresClefRoutes.js";
import motDuMaireRoutes from "./routes/motDuMaireRoutes.js";
import infrastructureRoutes from "./routes/infrastructureRoutes.js";

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/projets", projetRoutes);
app.use("/api/actualites", actualiteRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/galerie", galerieRoutes);
app.use("/api/candidatures", candidatureRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/newsletter", newsletterRoutes);
app.use("/api/chiffres-clef", chiffresClefRoutes);
app.use("/api/mot-du-maire", motDuMaireRoutes);
app.use("/api/infrastructures", infrastructureRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`));