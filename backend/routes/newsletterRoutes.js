import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import {
  abonner,
  desabonner,
  getAbonnes,
  supprimerAbonne,
  exporterEmails,
  getStatsNewsletter,
} from "../controllers/newsletterController.js";

const router = express.Router();

// Routes publiques
router.post("/subscribe", abonner);
router.delete("/unsubscribe/:email", desabonner);

// Routes protégées (admin)
router.get("/", verifierToken, estAdmin, getAbonnes);
router.get("/export", verifierToken, estAdmin, exporterEmails);
router.get("/stats", verifierToken, estAdmin, getStatsNewsletter);
router.delete("/:id", verifierToken, estAdmin, supprimerAbonne);

export default router;