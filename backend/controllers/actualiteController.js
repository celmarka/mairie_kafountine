import Actualite from "../models/Actualite.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Récupérer toutes les actualités
export const getActualites = async (req, res) => {
  try {
    const actualites = await Actualite.find().sort({ date: -1 });
    res.json({ success: true, data: actualites });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer une actualité par ID (incrémente les vues)
export const getActualiteParId = async (req, res) => {
  try {
    const actualite = await Actualite.findById(req.params.id);
    if (!actualite) {
      return res.status(404).json({ message: "Actualité non trouvée" });
    }
    
    // Incrémenter les vues
    await actualite.incrementerVues();
    
    res.json({ success: true, data: actualite });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Créer une actualité
export const creerActualite = async (req, res) => {
  try {
    const {
      titre,
      contenu,
      date,
      categorie,
      videoUrl,
      auteur,
      typeMedia,
      actes,
    } = req.body;

    // Récupérer l'image si uploadée
    const image = req.file ? `/uploads/${req.file.filename}` : "";

    // Déterminer le type de média
    let mediaType = typeMedia || "image";
    if (videoUrl && videoUrl.trim() !== "") {
      mediaType = "video";
    }

    const nouvelleActualite = new Actualite({
      titre,
      contenu,
      date: date || Date.now(),
      categorie: categorie || "Evenement",
      vues: 0,
      image,
      videoUrl: videoUrl || "",
      typeMedia: mediaType,
      auteur: auteur || "Service Communication",
      actes: actes || [],
    });

    await nouvelleActualite.save();

    res.status(201).json({
      success: true,
      message: "Actualité créée avec succès",
      data: nouvelleActualite,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier une actualité
export const modifierActualite = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      titre,
      contenu,
      date,
      categorie,
      videoUrl,
      auteur,
      typeMedia,
    } = req.body;

    const actualite = await Actualite.findById(id);
    if (!actualite) {
      return res.status(404).json({ message: "Actualité non trouvée" });
    }

    // Mettre à jour les champs
    if (titre !== undefined) actualite.titre = titre;
    if (contenu !== undefined) actualite.contenu = contenu;
    if (date !== undefined) actualite.date = date;
    if (categorie !== undefined) actualite.categorie = categorie;
    if (videoUrl !== undefined) actualite.videoUrl = videoUrl;
    if (auteur !== undefined) actualite.auteur = auteur;

    // Gérer le type de média
    let mediaType = typeMedia || "image";
    if (videoUrl && videoUrl.trim() !== "") {
      mediaType = "video";
    }
    actualite.typeMedia = mediaType;

    // Nouvelle image si uploadée
    if (req.file) {
      // Supprimer l'ancienne image
      if (actualite.image && actualite.image !== "") {
        const oldImagePath = path.join(__dirname, "..", actualite.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      actualite.image = `/uploads/${req.file.filename}`;
    }

    await actualite.save();

    res.json({
      success: true,
      message: "Actualité modifiée avec succès",
      data: actualite,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer une actualité
export const supprimerActualite = async (req, res) => {
  try {
    const { id } = req.params;

    const actualite = await Actualite.findById(id);
    if (!actualite) {
      return res.status(404).json({ message: "Actualité non trouvée" });
    }

    // Supprimer l'image associée
    if (actualite.image && actualite.image !== "") {
      const imagePath = path.join(__dirname, "..", actualite.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Actualite.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Actualité supprimée avec succès",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Ajouter un acte à une actualité
export const ajouterActe = async (req, res) => {
  try {
    const { id } = req.params;
    const { titre, description } = req.body;

    const actualite = await Actualite.findById(id);
    if (!actualite) {
      return res.status(404).json({ message: "Actualité non trouvée" });
    }

    actualite.actes.push({
      titre,
      description,
      date: new Date(),
    });

    await actualite.save();

    res.json({
      success: true,
      message: "Acte ajouté avec succès",
      data: actualite,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les actualités par catégorie
export const getActualitesParCategorie = async (req, res) => {
  try {
    const { categorie } = req.params;
    const actualites = await Actualite.find({ categorie }).sort({ date: -1 });
    res.json({ success: true, data: actualites });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les actualités les plus vues
export const getActualitesLesPlusVues = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const actualites = await Actualite.find().sort({ vues: -1 }).limit(limit);
    res.json({ success: true, data: actualites });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};