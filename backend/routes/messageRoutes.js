import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import {
  envoyerMessage,
  getMessages,
  getMessageParId,
  marquerCommeLu,
  repondreMessage,
  supprimerMessage,
  getStatsMessages,
} from "../controllers/messageController.js";

const router = express.Router();

// Routes publiques
router.post("/", envoyerMessage);

// Routes protégées (admin)
router.get("/", verifierToken, estAdmin, getMessages);
router.get("/stats", verifierToken, estAdmin, getStatsMessages);
router.get("/:id", verifierToken, estAdmin, getMessageParId);
router.put("/:id/lu", verifierToken, estAdmin, marquerCommeLu);
router.post("/:id/repondre", verifierToken, estAdmin, repondreMessage);
router.delete("/:id", verifierToken, estAdmin, supprimerMessage);

export default router;