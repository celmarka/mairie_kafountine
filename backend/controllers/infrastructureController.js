import Infrastructure from "../models/Infrastructure.js";

// Récupérer les infrastructures actives
export const getInfrastructures = async (req, res) => {
  try {
    let infrastructures = await Infrastructure.findOne({ isActive: true });
    
    if (!infrastructures) {
      infrastructures = await Infrastructure.create({
        ecolesPrimaires: 8,
        cem: 2,
        lycees: 1,
        casesSante: 3,
        marches: 2
      });
    }
    
    res.status(200).json({
      success: true,
      data: infrastructures
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mettre à jour les infrastructures (admin seulement)
export const updateInfrastructures = async (req, res) => {
  try {
    const { ecolesPrimaires, cem, lycees, casesSante, marches, icones } = req.body;
    
    let infrastructures = await Infrastructure.findOne({ isActive: true });
    
    if (!infrastructures) {
      infrastructures = new Infrastructure();
    }
    
    if (ecolesPrimaires !== undefined) infrastructures.ecolesPrimaires = ecolesPrimaires;
    if (cem !== undefined) infrastructures.cem = cem;
    if (lycees !== undefined) infrastructures.lycees = lycees;
    if (casesSante !== undefined) infrastructures.casesSante = casesSante;
    if (marches !== undefined) infrastructures.marches = marches;
    if (icones) infrastructures.icones = icones;
    
    infrastructures.updatedBy = req.user?._id;
    
    await infrastructures.save();
    
    res.status(200).json({
      success: true,
      data: infrastructures
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};