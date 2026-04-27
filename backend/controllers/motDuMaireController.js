import MotDuMaire from "../models/MotDuMaire.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getMotDuMaire = async (req, res) => {
  try {
    let motMaire = await MotDuMaire.findOne({ isActive: true });
    
    if (!motMaire) {
      motMaire = await MotDuMaire.create({
        prenom: "David",
        nom: "Diatta",
        slogan: "Ensemble, cultivons l'avenir de Kafountine",
        sesMots: "Message par défaut...",
        fonction: "Maire de Kafountine"
      });
    }
    
    res.status(200).json({
      success: true,
      data: motMaire
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const updateMotDuMaire = async (req, res) => {
  try {
    console.log("=== MISE À JOUR MOT DU MAIRE ===");
    console.log("Body:", req.body);
    console.log("File:", req.file);
    
    const { prenom, nom, slogan, sesMots, fonction } = req.body;
    
    let motMaire = await MotDuMaire.findOne({ isActive: true });
    
    if (!motMaire) {
      motMaire = new MotDuMaire();
    }
    
    if (prenom !== undefined) motMaire.prenom = prenom;
    if (nom !== undefined) motMaire.nom = nom;
    if (slogan !== undefined) motMaire.slogan = slogan;
    if (sesMots !== undefined) motMaire.sesMots = sesMots;
    if (fonction !== undefined) motMaire.fonction = fonction;
    
    // Gérer la photo
    if (req.file) {
      // Supprimer l'ancienne photo
      if (motMaire.photo && motMaire.photo !== "") {
        const oldPhotoPath = path.join(__dirname, "..", motMaire.photo);
        if (fs.existsSync(oldPhotoPath)) {
          fs.unlinkSync(oldPhotoPath);
          console.log("Ancienne photo supprimée:", oldPhotoPath);
        }
      }
      motMaire.photo = `/uploads/${req.file.filename}`;
      console.log("Nouvelle photo sauvegardée:", motMaire.photo);
    }
    
    motMaire.updatedBy = req.user?._id;
    
    await motMaire.save();
    
    res.status(200).json({
      success: true,
      data: motMaire
    });
  } catch (error) {
    console.error("Erreur update:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const uploadPhotoMaire = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Aucune image fournie"
      });
    }
    
    const photoPath = `/uploads/${req.file.filename}`;
    
    let motMaire = await MotDuMaire.findOne({ isActive: true });
    
    if (!motMaire) {
      motMaire = new MotDuMaire();
    }
    
    if (motMaire.photo && motMaire.photo !== "") {
      const oldPhotoPath = path.join(__dirname, "..", motMaire.photo);
      if (fs.existsSync(oldPhotoPath)) {
        fs.unlinkSync(oldPhotoPath);
      }
    }
    
    motMaire.photo = photoPath;
    motMaire.updatedBy = req.user?._id;
    
    await motMaire.save();
    
    res.status(200).json({
      success: true,
      data: { photo: photoPath }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};