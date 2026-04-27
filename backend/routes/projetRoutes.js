import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import {
  getProjets,
  getProjetParId,
  creerProjet,
  modifierProjet,
  supprimerProjet,
  ajouterActe,
  modifierAvancement,
} from "../controllers/projetController.js";

const router = express.Router();

// Routes publiques (consultation)
router.get("/", getProjets);
router.get("/:id", getProjetParId);

// Routes protégées (administration)
router.post("/", verifierToken, estAdmin, upload.single("image"), creerProjet);
router.put("/:id", verifierToken, estAdmin, upload.single("image"), modifierProjet);
router.delete("/:id", verifierToken, estAdmin, supprimerProjet);
router.post("/:id/actes", verifierToken, estAdmin, ajouterActe);
router.put("/:id/avancement", verifierToken, estAdmin, modifierAvancement);

export default router;