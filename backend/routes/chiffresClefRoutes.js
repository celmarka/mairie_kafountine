import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import { getChiffresClef, updateChiffresClef } from "../controllers/chiffresClefController.js";

const router = express.Router();

// Route publique (consultation)
router.get("/", getChiffresClef);

// Route protégée (administration)
router.put("/", verifierToken, estAdmin, updateChiffresClef);

export default router;