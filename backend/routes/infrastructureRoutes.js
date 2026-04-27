import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import { getInfrastructures, updateInfrastructures } from "../controllers/infrastructureController.js";

const router = express.Router();

// Route publique (consultation)
router.get("/", getInfrastructures);

// Route protégée (administration)
router.put("/", verifierToken, estAdmin, updateInfrastructures);

export default router;