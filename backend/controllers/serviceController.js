import Service from "../models/Service.js";

// Récupérer tous les services
export const getServices = async (req, res) => {
  try {
    const services = await Service.find({ estActif: true }).sort({ categorie: 1, nom: 1 });
    res.json({ success: true, data: services });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer un service par ID
export const getServiceParId = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Service non trouvé" });
    }
    res.json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les services par catégorie
export const getServicesParCategorie = async (req, res) => {
  try {
    const { categorie } = req.params;
    const services = await Service.find({ categorie, estActif: true });
    res.json({ success: true, data: services });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les services par sous-catégorie
export const getServicesParSousCategorie = async (req, res) => {
  try {
    const { sousCategorie } = req.params;
    const services = await Service.find({ sousCategorie, estActif: true });
    res.json({ success: true, data: services });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Créer un service (Admin)
export const creerService = async (req, res) => {
  try {
    const {
      nom,
      description,
      categorie,
      sousCategorie,
      prix,
      dureeTraitement,
      documentsRequis,
      procedure,
      typeTarif,
      formuleCalcul,
    } = req.body;

    const nouveauService = new Service({
      nom,
      description,
      categorie,
      sousCategorie: sousCategorie || "autre",
      prix,
      dureeTraitement: dureeTraitement || "3-5 jours",
      documentsRequis: documentsRequis || [],
      procedure: procedure || [],
      typeTarif: typeTarif || "fixe",
      formuleCalcul: formuleCalcul || "",
      estActif: true,
    });

    await nouveauService.save();

    res.status(201).json({
      success: true,
      message: "Service créé avec succès",
      data: nouveauService,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier un service (Admin)
export const modifierService = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const service = await Service.findByIdAndUpdate(
      id,
      { ...updates },
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ message: "Service non trouvé" });
    }

    res.json({
      success: true,
      message: "Service modifié avec succès",
      data: service,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un service (Admin) - désactivation plutôt que suppression
export const supprimerService = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findByIdAndUpdate(
      id,
      { estActif: false },
      { new: true }
    );

    if (!service) {
      return res.status(404).json({ message: "Service non trouvé" });
    }

    res.json({
      success: true,
      message: "Service désactivé avec succès",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Activer un service (Admin)
export const activerService = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findByIdAndUpdate(
      id,
      { estActif: true },
      { new: true }
    );

    if (!service) {
      return res.status(404).json({ message: "Service non trouvé" });
    }

    res.json({
      success: true,
      message: "Service activé avec succès",
      data: service,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Calculer le montant d'une taxe (pour les taxes variables)
export const calculerTaxe = async (req, res) => {
  try {
    const { id } = req.params;
    const { valeur } = req.body; // Valeur pour le calcul (ex: puissance fiscale, surface, etc.)

    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service non trouvé" });
    }

    let montant = service.prix;

    if (service.typeTarif === "variable" && service.formuleCalcul && valeur) {
      // Exemple de formule : "valeur * 100" ou "valeur * 0.05"
      try {
        montant = eval(service.formuleCalcul.replace("valeur", valeur));
      } catch (e) {
        montant = service.prix;
      }
    } else if (service.typeTarif === "pourcentage" && valeur) {
      montant = (valeur * service.prix) / 100;
    }

    res.json({
      success: true,
      montant: Math.round(montant),
      devise: "FCFA",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};