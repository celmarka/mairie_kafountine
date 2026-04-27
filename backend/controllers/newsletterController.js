import Newsletter from "../models/Newsletter.js";

// S'abonner (public)
export const abonner = async (req, res) => {
  try {
    const { email } = req.body;
    
    const existant = await Newsletter.findOne({ email });
    if (existant) {
      if (existant.estActif) {
        return res.status(400).json({ message: "Email déjà inscrit" });
      } else {
        // Réactiver
        existant.estActif = true;
        existant.dateDesabonnement = null;
        await existant.save();
        return res.json({ success: true, message: "Réabonnement réussi" });
      }
    }
    
    const nouvelAbonne = new Newsletter({ email });
    await nouvelAbonne.save();
    
    res.status(201).json({ success: true, message: "Inscription réussie" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Se désabonner (public)
export const desabonner = async (req, res) => {
  try {
    const { email } = req.params;
    
    const abonne = await Newsletter.findOne({ email });
    if (!abonne) {
      return res.status(404).json({ message: "Email non trouvé" });
    }
    
    abonne.estActif = false;
    abonne.dateDesabonnement = new Date();
    await abonne.save();
    
    res.json({ success: true, message: "Désabonnement réussi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer tous les abonnés (admin)
export const getAbonnes = async (req, res) => {
  try {
    const { actif } = req.query;
    let filter = {};
    if (actif !== undefined) filter.estActif = actif === "true";
    
    const abonnes = await Newsletter.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: abonnes.length, data: abonnes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un abonné (admin)
export const supprimerAbonne = async (req, res) => {
  try {
    const { id } = req.params;
    await Newsletter.findByIdAndDelete(id);
    res.json({ success: true, message: "Abonné supprimé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Exporter les emails (admin)
export const exporterEmails = async (req, res) => {
  try {
    const abonnes = await Newsletter.find({ estActif: true }).select("email");
    const emails = abonnes.map(a => a.email);
    
    res.json({ success: true, data: emails });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Statistiques newsletter (admin)
export const getStatsNewsletter = async (req, res) => {
  try {
    const total = await Newsletter.countDocuments();
    const actifs = await Newsletter.countDocuments({ estActif: true });
    const inactifs = await Newsletter.countDocuments({ estActif: false });
    
    res.json({ success: true, data: { total, actifs, inactifs } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};