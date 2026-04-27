import ChiffresClef from "../models/ChiffresClef.js";

// Récupérer les chiffres clés actifs
export const getChiffresClef = async (req, res) => {
  try {
    let chiffres = await ChiffresClef.findOne({ isActive: true });
    
    if (!chiffres) {
      chiffres = await ChiffresClef.create({});
    }
    
    res.status(200).json({
      success: true,
      data: chiffres
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mettre à jour les chiffres clés (admin seulement)
export const updateChiffresClef = async (req, res) => {
  try {
    const { habitants, superficie, villages, projetsRealises, icones } = req.body;
    
    let chiffres = await ChiffresClef.findOne({ isActive: true });
    
    if (!chiffres) {
      chiffres = new ChiffresClef();
    }
    
    if (habitants !== undefined) chiffres.habitants = habitants;
    if (superficie !== undefined) chiffres.superficie = superficie;
    if (villages !== undefined) chiffres.villages = villages;
    if (projetsRealises !== undefined) chiffres.projetsRealises = projetsRealises;
    if (icones) chiffres.icones = icones;
    chiffres.updatedBy = req.user?._id;
    
    await chiffres.save();
    
    res.status(200).json({
      success: true,
      data: chiffres
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};