// Dans backend/routes/adminRoutes.js
import express from "express";
import { verifierToken, estAdmin, estSuperAdmin } from "../middleware/auth.js";
import {
  getUtilisateurs,
  getUtilisateurParId,
  creerUtilisateur,
  modifierUtilisateur,
  supprimerUtilisateur,
  changerMotDePasse  // ← AJOUTEZ CETTE IMPORTATION
} from "../controllers/adminController.js";

const router = express.Router();

// Routes existantes
router.get("/utilisateurs", verifierToken, estSuperAdmin, getUtilisateurs);
router.get("/utilisateurs/:id", verifierToken, estSuperAdmin, getUtilisateurParId);
router.post("/utilisateurs", verifierToken, estSuperAdmin, creerUtilisateur);
router.put("/utilisateurs/:id", verifierToken, estSuperAdmin, modifierUtilisateur);
router.delete("/utilisateurs/:id", verifierToken, estSuperAdmin, supprimerUtilisateur);

// NOUVELLE ROUTE - Changer le mot de passe de l'utilisateur connecté
router.put("/changer-mot-de-passe", verifierToken, changerMotDePasse);

export default router;