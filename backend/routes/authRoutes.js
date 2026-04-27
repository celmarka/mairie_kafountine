import express from "express";
import { 
  register, 
  login, 
  verifierToken, 
  changerMotDePasse 
} from "../controllers/authController.js";
import { verifierToken as authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Routes publiques
router.post("/register", register);
router.post("/login", login);

// Routes protégées (nécessitent un token)
router.get("/verify", authMiddleware, verifierToken);
router.put("/changer-mot-de-passe", authMiddleware, changerMotDePasse);

export default router;