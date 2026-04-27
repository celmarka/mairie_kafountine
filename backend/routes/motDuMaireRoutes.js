import express from "express";
import { verifierToken, estAdmin } from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import { getMotDuMaire, updateMotDuMaire, uploadPhotoMaire } from "../controllers/motDuMaireController.js";

const router = express.Router();

router.get("/", getMotDuMaire);
router.put("/", verifierToken, estAdmin, upload.single("photo"), updateMotDuMaire);
router.post("/upload-photo", verifierToken, estAdmin, upload.single("photo"), uploadPhotoMaire);

export default router;