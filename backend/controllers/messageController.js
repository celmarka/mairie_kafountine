import Message from "../models/Message.js";

// Envoyer un message (public)
export const envoyerMessage = async (req, res) => {
  try {
    const message = new Message(req.body);
    await message.save();
    
    res.status(201).json({
      success: true,
      message: "Message envoyé avec succès",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer tous les messages (admin)
export const getMessages = async (req, res) => {
  try {
    const { estLu } = req.query;
    let filter = {};
    if (estLu !== undefined) filter.estLu = estLu === "true";
    
    const messages = await Message.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer un message par ID
export const getMessageParId = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: "Message non trouvé" });
    }
    res.json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Marquer comme lu (admin)
export const marquerCommeLu = async (req, res) => {
  try {
    const { id } = req.params;
    const message = await Message.findByIdAndUpdate(
      id,
      { estLu: true, dateLecture: new Date() },
      { new: true }
    );
    
    if (!message) {
      return res.status(404).json({ message: "Message non trouvé" });
    }
    
    res.json({ success: true, message: "Message marqué comme lu" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Répondre à un message (admin)
export const repondreMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { reponse } = req.body;
    
    const message = await Message.findByIdAndUpdate(
      id,
      { reponse, dateReponse: new Date() },
      { new: true }
    );
    
    if (!message) {
      return res.status(404).json({ message: "Message non trouvé" });
    }
    
    res.json({ success: true, message: "Réponse envoyée" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un message (admin)
export const supprimerMessage = async (req, res) => {
  try {
    const { id } = req.params;
    await Message.findByIdAndDelete(id);
    res.json({ success: true, message: "Message supprimé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Statistiques des messages (admin)
export const getStatsMessages = async (req, res) => {
  try {
    const total = await Message.countDocuments();
    const nonLus = await Message.countDocuments({ estLu: false });
    const lus = await Message.countDocuments({ estLu: true });
    const avecReponse = await Message.countDocuments({ reponse: { $ne: "" } });
    
    res.json({ success: true, data: { total, nonLus, lus, avecReponse } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};