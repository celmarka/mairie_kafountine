import Utilisateur from "../models/Utilisateur.js";
import jwt from "jsonwebtoken";

// Générer un token JWT
const genererToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// INSCRIPTION
export const register = async (req, res) => {
  try {
    const { email, motDePasse, nom, prenom } = req.body;

    // Vérifier si l'email existe déjà
    const utilisateurExistant = await Utilisateur.findOne({ email });
    if (utilisateurExistant) {
      return res.status(400).json({ message: "Cet email est déjà utilisé" });
    }

    // Compter le nombre d'utilisateurs
    const nbUtilisateurs = await Utilisateur.countDocuments();
    
    // Premier utilisateur = super_admin, sinon admin
    const role = nbUtilisateurs === 0 ? "super_admin" : "admin";

    // Créer l'utilisateur
    const nouvelUtilisateur = new Utilisateur({
      email,
      motDePasse,
      nom: nom || "",
      prenom: prenom || "",
      role,
      estActif: true,
    });

    await nouvelUtilisateur.save();

    res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès",
      utilisateur: {
        id: nouvelUtilisateur._id,
        email: nouvelUtilisateur.email,
        nom: nouvelUtilisateur.nom,
        prenom: nouvelUtilisateur.prenom,
        role: nouvelUtilisateur.role,
      },
    });
  } catch (error) {
    console.error("Erreur register:", error);
    res.status(500).json({ message: error.message });
  }
};

// CONNEXION
export const login = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    // Vérifier si l'utilisateur existe
    const utilisateur = await Utilisateur.findOne({ email });
    if (!utilisateur) {
      return res.status(400).json({ message: "Email ou mot de passe incorrect" });
    }

    // Vérifier le mot de passe
    const motDePasseValide = await utilisateur.comparerMotDePasse(motDePasse);
    if (!motDePasseValide) {
      return res.status(400).json({ message: "Email ou mot de passe incorrect" });
    }

    // Vérifier si le compte est actif
    if (!utilisateur.estActif) {
      return res.status(401).json({ message: "Compte désactivé" });
    }

    // Générer le token
    const token = genererToken(utilisateur._id, utilisateur.role);

    res.json({
      success: true,
      message: "Connexion réussie",
      token,
      utilisateur: {
        id: utilisateur._id,
        email: utilisateur.email,
        nom: utilisateur.nom,
        prenom: utilisateur.prenom,
        role: utilisateur.role,
      },
    });
  } catch (error) {
    console.error("Erreur login:", error);
    res.status(500).json({ message: error.message });
  }
};

// CHANGER LE MOT DE PASSE
export const changerMotDePasse = async (req, res) => {
  try {
    const { ancienMotDePasse, nouveauMotDePasse } = req.body;
    const userId = req.utilisateur.id;

    // Vérifier si l'utilisateur existe
    const utilisateur = await Utilisateur.findById(userId);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    // Vérifier l'ancien mot de passe
    const motDePasseValide = await utilisateur.comparerMotDePasse(ancienMotDePasse);
    if (!motDePasseValide) {
      return res.status(400).json({ message: "Ancien mot de passe incorrect" });
    }

    // Vérifier la longueur du nouveau mot de passe
    if (!nouveauMotDePasse || nouveauMotDePasse.length < 6) {
      return res.status(400).json({ message: "Le nouveau mot de passe doit contenir au moins 6 caractères" });
    }

    // Changer le mot de passe
    utilisateur.motDePasse = nouveauMotDePasse;
    await utilisateur.save();

    res.json({
      success: true,
      message: "Mot de passe modifié avec succès"
    });
  } catch (error) {
    console.error("Erreur changement mot de passe:", error);
    res.status(500).json({ message: error.message });
  }
};

// VÉRIFIER LE TOKEN
export const verifierToken = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.utilisateur.id).select("-motDePasse");
    if (!utilisateur) {
      return res.status(401).json({ message: "Token invalide" });
    }
    res.json({ success: true, utilisateur });
  } catch (error) {
    res.status(401).json({ message: "Token invalide" });
  }
};