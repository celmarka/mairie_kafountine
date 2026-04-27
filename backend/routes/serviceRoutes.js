import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import {
  getServices,
  getServiceParId,
  getServicesParCategorie,
  getServicesParSousCategorie,
  creerService,
  modifierService,
  supprimerService,
  activerService,
  calculerTaxe,
} from "../controllers/serviceController.js";

const router = express.Router();

// Routes publiques
router.get("/", getServices);
router.get("/:id", getServiceParId);
router.get("/categorie/:categorie", getServicesParCategorie);
router.get("/sous-categorie/:sousCategorie", getServicesParSousCategorie);
router.post("/:id/calculer", calculerTaxe); // Calcul taxe variable

// Routes protégées (Admin)
router.post("/", verifierToken, estAdmin, creerService);
router.put("/:id", verifierToken, estAdmin, modifierService);
router.delete("/:id", verifierToken, estAdmin, supprimerService);
router.put("/:id/activer", verifierToken, estAdmin, activerService);

export default router;