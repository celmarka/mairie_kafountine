import Projet from "../models/Projet.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Récupérer tous les projets
export const getProjets = async (req, res) => {
  try {
    const projets = await Projet.find().sort({ createdAt: -1 });
    res.json({ success: true, data: projets });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer un projet par ID
export const getProjetParId = async (req, res) => {
  try {
    const projet = await Projet.findById(req.params.id);
    if (!projet) {
      return res.status(404).json({ message: "Projet non trouvé" });
    }
    res.json({ success: true, data: projet });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Créer un projet (avec image)
export const creerProjet = async (req, res) => {
  try {
    const {
      titre,
      description,
      budget,
      dateDebut,
      dateFin,
      categorie,
      statut,
      avancement,
      localisation,
      actes,
    } = req.body;

    // Récupérer le chemin de l'image si uploadée
    const image = req.file ? `/uploads/${req.file.filename}` : "";

    const nouveauProjet = new Projet({
      titre,
      description,
      budget,
      dateDebut,
      dateFin,
      categorie,
      statut: statut || "a_venir",
      avancement: avancement || 0,
      localisation,
      image,
      actes: actes || [],
    });

    await nouveauProjet.save();

    res.status(201).json({
      success: true,
      message: "Projet créé avec succès",
      data: nouveauProjet,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier un projet
export const modifierProjet = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      titre,
      description,
      budget,
      dateDebut,
      dateFin,
      categorie,
      statut,
      avancement,
      localisation,
    } = req.body;

    const projet = await Projet.findById(id);
    if (!projet) {
      return res.status(404).json({ message: "Projet non trouvé" });
    }

    // Mettre à jour les champs
    if (titre !== undefined) projet.titre = titre;
    if (description !== undefined) projet.description = description;
    if (budget !== undefined) projet.budget = budget;
    if (dateDebut !== undefined) projet.dateDebut = dateDebut;
    if (dateFin !== undefined) projet.dateFin = dateFin;
    if (categorie !== undefined) projet.categorie = categorie;
    if (statut !== undefined) projet.statut = statut;
    if (avancement !== undefined) projet.avancement = avancement;
    if (localisation !== undefined) projet.localisation = localisation;

    // Nouvelle image si uploadée
    if (req.file) {
      // Supprimer l'ancienne image
      if (projet.image && projet.image !== "") {
        const oldImagePath = path.join(__dirname, "..", projet.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      projet.image = `/uploads/${req.file.filename}`;
    }

    await projet.save();

    res.json({
      success: true,
      message: "Projet modifié avec succès",
      data: projet,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un projet
export const supprimerProjet = async (req, res) => {
  try {
    const { id } = req.params;

    const projet = await Projet.findById(id);
    if (!projet) {
      return res.status(404).json({ message: "Projet non trouvé" });
    }

    // Supprimer l'image associée
    if (projet.image && projet.image !== "") {
      const imagePath = path.join(__dirname, "..", projet.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Projet.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Projet supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Ajouter un acte à un projet
export const ajouterActe = async (req, res) => {
  try {
    const { id } = req.params;
    const { titre, description } = req.body;

    const projet = await Projet.findById(id);
    if (!projet) {
      return res.status(404).json({ message: "Projet non trouvé" });
    }

    projet.actes.push({
      titre,
      description,
      date: new Date(),
    });

    await projet.save();

    res.json({
      success: true,
      message: "Acte ajouté avec succès",
      data: projet,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier l'avancement d'un projet
export const modifierAvancement = async (req, res) => {
  try {
    const { id } = req.params;
    const { avancement } = req.body;

    if (avancement < 0 || avancement > 100) {
      return res.status(400).json({ message: "L'avancement doit être entre 0 et 100" });
    }

    const projet = await Projet.findById(id);
    if (!projet) {
      return res.status(404).json({ message: "Projet non trouvé" });
    }

    projet.avancement = avancement;
    
    // Mise à jour automatique du statut en fonction de l'avancement
    if (avancement === 0) {
      projet.statut = "a_venir";
    } else if (avancement > 0 && avancement < 100) {
      projet.statut = "en_cours";
    } else if (avancement === 100) {
      projet.statut = "termine";
    }

    await projet.save();

    res.json({
      success: true,
      message: "Avancement mis à jour",
      data: projet,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};