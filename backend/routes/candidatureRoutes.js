import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import uploadCandidature from "../middleware/uploadCandidature.js";
import {
  soumettreCandidature,
  getCandidatures,
  getCandidatureParId,
  telechargerFichier,
  suivreCandidature,
  modifierStatut,
  supprimerCandidature,
  getStatsCandidatures,
} from "../controllers/candidatureController.js";

const router = express.Router();

// Routes publiques
router.post(
  "/",
  uploadCandidature.fields([
    { name: "cv", maxCount: 1 },
    { name: "lettreMotivation", maxCount: 1 },
    { name: "convention", maxCount: 1 },
  ]),
  soumettreCandidature
);
router.get("/suivi/:email", suivreCandidature);

// Routes protégées (admin)
router.get("/", verifierToken, estAdmin, getCandidatures);
router.get("/stats", verifierToken, estAdmin, getStatsCandidatures);
router.get("/:id", verifierToken, estAdmin, getCandidatureParId);
router.get("/:id/telecharger/:type", verifierToken, estAdmin, telechargerFichier);
router.put("/:id/statut", verifierToken, estAdmin, modifierStatut);
router.delete("/:id", verifierToken, estAdmin, supprimerCandidature);

export default router;