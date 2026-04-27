import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import {
  getActualites,
  getActualiteParId,
  creerActualite,
  modifierActualite,
  supprimerActualite,
  ajouterActe,
  getActualitesParCategorie,
  getActualitesLesPlusVues,
} from "../controllers/actualiteController.js";

const router = express.Router();

// Routes publiques (consultation)
router.get("/", getActualites);
router.get("/plus-vues", getActualitesLesPlusVues);
router.get("/categorie/:categorie", getActualitesParCategorie);
router.get("/:id", getActualiteParId);


// Routes protégées (administration)
router.post("/", verifierToken, estAdmin, upload.single("image"), creerActualite);
router.put("/:id", verifierToken, estAdmin, upload.single("image"), modifierActualite);
router.delete("/:id", verifierToken, estAdmin, supprimerActualite);
router.post("/:id/actes", verifierToken, estAdmin, ajouterActe);

export default router;