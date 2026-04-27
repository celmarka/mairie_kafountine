import Candidature from "../models/Candidature.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Soumettre une candidature (public) - avec fichiers
export const soumettreCandidature = async (req, res) => {
  try {
    const {
      nom, prenom, email, telephone,
      dateNaissance, lieuNaissance,
      niveauEtude, etablissement, specialite, anneeEtude,
      stageSouhaite, dureeSouhaitee, dateDebutSouhaitee,
      message,
    } = req.body;

    // Vérifier les fichiers
    if (!req.files || !req.files.cv) {
      return res.status(400).json({ message: "Le CV est obligatoire" });
    }
    if (!req.files.lettreMotivation) {
      return res.status(400).json({ message: "La lettre de motivation est obligatoire" });
    }

    const candidature = new Candidature({
      nom, prenom, email, telephone,
      dateNaissance, lieuNaissance,
      niveauEtude, etablissement, specialite, anneeEtude,
      stageSouhaite, dureeSouhaitee, dateDebutSouhaitee,
      cv: `/uploads/cvs/${req.files.cv[0].filename}`,
      lettreMotivation: `/uploads/lettres/${req.files.lettreMotivation[0].filename}`,
      convention: req.files.convention ? `/uploads/conventions/${req.files.convention[0].filename}` : "",
      message: message || "",
      statut: "en_attente",
    });

    await candidature.save();

    res.status(201).json({
      success: true,
      message: "Candidature soumise avec succès",
      data: { id: candidature._id, statut: candidature.statut },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer toutes les candidatures (admin)
export const getCandidatures = async (req, res) => {
  try {
    const { statut, search } = req.query;
    let filter = {};
    
    if (statut && statut !== "all") filter.statut = statut;
    if (search) {
      filter.$or = [
        { nom: { $regex: search, $options: "i" } },
        { prenom: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    
    const candidatures = await Candidature.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: candidatures.length, data: candidatures });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer une candidature par ID
export const getCandidatureParId = async (req, res) => {
  try {
    const candidature = await Candidature.findById(req.params.id);
    if (!candidature) {
      return res.status(404).json({ message: "Candidature non trouvée" });
    }
    res.json({ success: true, data: candidature });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Télécharger un fichier de candidature (admin)
export const telechargerFichier = async (req, res) => {
  try {
    const { id, type } = req.params;
    const candidature = await Candidature.findById(id);
    
    if (!candidature) {
      return res.status(404).json({ message: "Candidature non trouvée" });
    }
    
    let filePath = "";
    if (type === "cv") filePath = candidature.cv;
    else if (type === "lettre") filePath = candidature.lettreMotivation;
    else if (type === "convention") filePath = candidature.convention;
    else return res.status(400).json({ message: "Type de fichier invalide" });
    
    if (!filePath) {
      return res.status(404).json({ message: "Fichier non trouvé" });
    }
    
    const fullPath = path.join(__dirname, "..", filePath);
    if (fs.existsSync(fullPath)) {
      res.download(fullPath, path.basename(fullPath));
    } else {
      res.status(404).json({ message: "Fichier introuvable sur le serveur" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Suivi de candidature par email (public)
export const suivreCandidature = async (req, res) => {
  try {
    const { email } = req.params;
    const candidatures = await Candidature.find({ email })
      .select("-cv -lettreMotivation -convention")
      .sort({ createdAt: -1 });
    res.json({ success: true, data: candidatures });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier le statut d'une candidature (admin)
export const modifierStatut = async (req, res) => {
  try {
    const { id } = req.params;
    const { statut, commentaireAdmin } = req.body;
    
    const candidature = await Candidature.findByIdAndUpdate(
      id,
      {
        statut,
        commentaireAdmin,
        dateTraitement: new Date(),
      },
      { new: true }
    );
    
    if (!candidature) {
      return res.status(404).json({ message: "Candidature non trouvée" });
    }
    
    res.json({ success: true, message: "Statut mis à jour", data: candidature });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer une candidature (admin) - avec suppression fichiers
export const supprimerCandidature = async (req, res) => {
  try {
    const { id } = req.params;
    const candidature = await Candidature.findById(id);
    
    if (!candidature) {
      return res.status(404).json({ message: "Candidature non trouvée" });
    }
    
    // Supprimer les fichiers associés
    const fichiers = [candidature.cv, candidature.lettreMotivation, candidature.convention];
    for (const fichier of fichiers) {
      if (fichier) {
        const fichierPath = path.join(__dirname, "..", fichier);
        if (fs.existsSync(fichierPath)) {
          fs.unlinkSync(fichierPath);
        }
      }
    }
    
    await Candidature.findByIdAndDelete(id);
    res.json({ success: true, message: "Candidature supprimée" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Statistiques des candidatures (admin)
export const getStatsCandidatures = async (req, res) => {
  try {
    const total = await Candidature.countDocuments();
    const enAttente = await Candidature.countDocuments({ statut: "en_attente" });
    const enCours = await Candidature.countDocuments({ statut: "en_cours" });
    const validees = await Candidature.countDocuments({ statut: "validee" });
    const refusees = await Candidature.countDocuments({ statut: "refusee" });
    
    res.json({
      success: true,
      data: { total, enAttente, enCours, validees, refusees },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};