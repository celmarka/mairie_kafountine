import Galerie from "../models/Galerie.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Récupérer toutes les images
export const getImages = async (req, res) => {
  try {
    const { categorie, limit } = req.query;
    let filter = { estActive: true };
    
    if (categorie && categorie !== "all") {
      filter.categorie = categorie;
    }
    
    let query = Galerie.find(filter).sort({ datePrise: -1 });
    
    if (limit) {
      query = query.limit(parseInt(limit));
    }
    
    const images = await query;
    res.json({ success: true, count: images.length, data: images });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer une image par ID
export const getImageParId = async (req, res) => {
  try {
    const image = await Galerie.findById(req.params.id);
    if (!image) {
      return res.status(404).json({ message: "Image non trouvée" });
    }
    res.json({ success: true, data: image });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les images par catégorie
export const getImagesParCategorie = async (req, res) => {
  try {
    const { categorie } = req.params;
    const images = await Galerie.find({ categorie, estActive: true }).sort({ datePrise: -1 });
    res.json({ success: true, data: images });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les dernières images
export const getDernieresImages = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 6;
    const images = await Galerie.find({ estActive: true })
      .sort({ createdAt: -1 })
      .limit(limit);
    res.json({ success: true, data: images });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Créer une image (upload)
export const creerImage = async (req, res) => {
  try {
    const { titre, description, categorie, datePrise, auteur } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Aucune image fournie" });
    }

    const nouvelleImage = new Galerie({
      titre,
      description: description || "",
      image: `/uploads/${req.file.filename}`,
      categorie: categorie || "evenements",
      datePrise: datePrise || Date.now(),
      auteur: auteur || "Mairie de Kafountine",
      likes: 0,
      telechargements: 0,
      estActive: true,
    });

    await nouvelleImage.save();

    res.status(201).json({
      success: true,
      message: "Image ajoutée à la galerie",
      data: nouvelleImage,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Création multiple d'images (upload multiple)
export const creerImagesMultiple = async (req, res) => {
  try {
    const { titre, description, categorie, datePrise, auteur } = req.body;
    
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "Aucune image fournie" });
    }

    const imagesCrees = [];
    
    for (const file of req.files) {
      const nouvelleImage = new Galerie({
        titre: `${titre} ${imagesCrees.length + 1}`,
        description: description || "",
        image: `/uploads/${file.filename}`,
        categorie: categorie || "evenements",
        datePrise: datePrise || Date.now(),
        auteur: auteur || "Mairie de Kafountine",
        likes: 0,
        telechargements: 0,
        estActive: true,
      });
      
      await nouvelleImage.save();
      imagesCrees.push(nouvelleImage);
    }

    res.status(201).json({
      success: true,
      message: `${imagesCrees.length} images ajoutées à la galerie`,
      data: imagesCrees,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier une image
export const modifierImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { titre, description, categorie, datePrise, auteur } = req.body;

    const image = await Galerie.findById(id);
    if (!image) {
      return res.status(404).json({ message: "Image non trouvée" });
    }

    if (titre !== undefined) image.titre = titre;
    if (description !== undefined) image.description = description;
    if (categorie !== undefined) image.categorie = categorie;
    if (datePrise !== undefined) image.datePrise = datePrise;
    if (auteur !== undefined) image.auteur = auteur;

    // Nouvelle image si uploadée
    if (req.file) {
      // Supprimer l'ancienne image
      if (image.image && image.image !== "") {
        const oldImagePath = path.join(__dirname, "..", image.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      image.image = `/uploads/${req.file.filename}`;
    }

    await image.save();

    res.json({
      success: true,
      message: "Image modifiée avec succès",
      data: image,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer une image
export const supprimerImage = async (req, res) => {
  try {
    const { id } = req.params;

    const image = await Galerie.findById(id);
    if (!image) {
      return res.status(404).json({ message: "Image non trouvée" });
    }

    // Supprimer le fichier image
    if (image.image && image.image !== "") {
      const imagePath = path.join(__dirname, "..", image.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Galerie.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Image supprimée avec succès",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Liker une image
export const likerImage = async (req, res) => {
  try {
    const { id } = req.params;
    const image = await Galerie.findById(id);
    
    if (!image) {
      return res.status(404).json({ message: "Image non trouvée" });
    }
    
    await image.incrementerLikes();
    
    res.json({
      success: true,
      message: "Image likée",
      likes: image.likes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Télécharger une image (incrémente compteur)
export const telechargerImage = async (req, res) => {
  try {
    const { id } = req.params;
    const image = await Galerie.findById(id);
    
    if (!image) {
      return res.status(404).json({ message: "Image non trouvée" });
    }
    
    await image.incrementerTelechargements();
    
    // Envoyer le fichier
    const imagePath = path.join(__dirname, "..", image.image);
    if (fs.existsSync(imagePath)) {
      res.download(imagePath, path.basename(imagePath));
    } else {
      res.status(404).json({ message: "Fichier image non trouvé" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les statistiques de la galerie
export const getStatsGalerie = async (req, res) => {
  try {
    const totalImages = await Galerie.countDocuments({ estActive: true });
    const totalLikes = await Galerie.aggregate([
      { $match: { estActive: true } },
      { $group: { _id: null, total: { $sum: "$likes" } } }
    ]);
    const totalTelechargements = await Galerie.aggregate([
      { $match: { estActive: true } },
      { $group: { _id: null, total: { $sum: "$telechargements" } } }
    ]);
    
    const statsParCategorie = await Galerie.aggregate([
      { $match: { estActive: true } },
      { $group: { _id: "$categorie", count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      data: {
        totalImages,
        totalLikes: totalLikes[0]?.total || 0,
        totalTelechargements: totalTelechargements[0]?.total || 0,
        parCategorie: statsParCategorie,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};