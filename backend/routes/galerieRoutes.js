import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import {
  getImages,
  getImageParId,
  getImagesParCategorie,
  getDernieresImages,
  creerImage,
  creerImagesMultiple,
  modifierImage,
  supprimerImage,
  likerImage,
  telechargerImage,
  getStatsGalerie,
} from "../controllers/galerieController.js";

const router = express.Router();

// Routes publiques (consultation)
router.get("/", getImages);
router.get("/dernieres", getDernieresImages);
router.get("/stats", getStatsGalerie);
router.get("/categorie/:categorie", getImagesParCategorie);
router.get("/:id", getImageParId);
router.post("/:id/liker", likerImage);
router.get("/:id/telecharger", telechargerImage);

// Routes protégées (administration)
router.post("/", verifierToken, estAdmin, upload.single("image"), creerImage);
router.post("/multiple", verifierToken, estAdmin, upload.array("images", 10), creerImagesMultiple);
router.put("/:id", verifierToken, estAdmin, upload.single("image"), modifierImage);
router.delete("/:id", verifierToken, estAdmin, supprimerImage);

export default router;