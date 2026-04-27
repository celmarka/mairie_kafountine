import Utilisateur from "../models/Utilisateur.js";

// Récupérer tous les utilisateurs (Super Admin uniquement)
export const getUtilisateurs = async (req, res) => {
  try {
    const utilisateurs = await Utilisateur.find()
      .select("-motDePasse")
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: utilisateurs.length,
      data: utilisateurs
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer un utilisateur par ID
export const getUtilisateurParId = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.params.id).select("-motDePasse");
    
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    
    res.json({ success: true, data: utilisateur });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Créer un utilisateur (Super Admin uniquement)
export const creerUtilisateur = async (req, res) => {
  try {
    const { email, motDePasse, nom, prenom, role } = req.body;

    const utilisateurExistant = await Utilisateur.findOne({ email });
    if (utilisateurExistant) {
      return res.status(400).json({ message: "Cet email est déjà utilisé" });
    }

    const nouvelUtilisateur = new Utilisateur({
      email,
      motDePasse,
      nom: nom || "",
      prenom: prenom || "",
      role: role || "admin",
      estActif: true,
    });

    await nouvelUtilisateur.save();

    res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès",
      data: {
        id: nouvelUtilisateur._id,
        email: nouvelUtilisateur.email,
        nom: nouvelUtilisateur.nom,
        prenom: nouvelUtilisateur.prenom,
        role: nouvelUtilisateur.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier un utilisateur
export const modifierUtilisateur = async (req, res) => {
  try {
    const { id } = req.params;
    const { nom, prenom, role, estActif } = req.body;

    const utilisateur = await Utilisateur.findById(id);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    if (nom !== undefined) utilisateur.nom = nom;
    if (prenom !== undefined) utilisateur.prenom = prenom;
    if (role !== undefined && req.utilisateur.role === "super_admin") {
      utilisateur.role = role;
    }
    if (estActif !== undefined && req.utilisateur.role === "super_admin") {
      utilisateur.estActif = estActif;
    }

    await utilisateur.save();

    res.json({
      success: true,
      message: "Utilisateur modifié avec succès",
      data: {
        id: utilisateur._id,
        email: utilisateur.email,
        nom: utilisateur.nom,
        prenom: utilisateur.prenom,
        role: utilisateur.role,
        estActif: utilisateur.estActif,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un utilisateur (Super Admin uniquement)
export const supprimerUtilisateur = async (req, res) => {
  try {
    const { id } = req.params;

    if (id === req.utilisateur.id) {
      return res.status(400).json({ message: "Vous ne pouvez pas supprimer votre propre compte" });
    }

    const utilisateur = await Utilisateur.findByIdAndDelete(id);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.json({
      success: true,
      message: "Utilisateur supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Changer le mot de passe de l'utilisateur connecté
export const changerMotDePasse = async (req, res) => {
  try {
    const { ancienMotDePasse, nouveauMotDePasse } = req.body;
    const userId = req.utilisateur.id; // Note: vous utilisez req.utilisateur (pas req.user)

    // Vérifier que l'utilisateur existe
    const utilisateur = await Utilisateur.findById(userId);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    // Vérifier l'ancien mot de passe
    const estValide = await utilisateur.comparerMotDePasse(ancienMotDePasse);
    if (!estValide) {
      return res.status(400).json({ message: "L'ancien mot de passe est incorrect" });
    }

    // Vérifier que le nouveau mot de passe a au moins 6 caractères
    if (nouveauMotDePasse.length < 6) {
      return res.status(400).json({ message: "Le nouveau mot de passe doit contenir au moins 6 caractères" });
    }

    // Changer le mot de passe (le middleware pre-save va le hasher automatiquement)
    utilisateur.motDePasse = nouveauMotDePasse;
    await utilisateur.save();

    res.status(200).json({ 
      success: true,
      message: "Mot de passe modifié avec succès" 
    });
  } catch (error) {
    console.error("Erreur changement mot de passe:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};