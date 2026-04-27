import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function DashboardAdmin() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // État utilisateur
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState("");

  // État des modals
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [modalType, setModalType] = useState("");
  const [currentItemId, setCurrentItemId] = useState(null);

  // État pour l'upload de fichiers
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [mediaType, setMediaType] = useState("image");
  

  // Données
  const [newsletterSubscribers, setNewsletterSubscribers] = useState([]);
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [messages, setMessages] = useState([]);

  // États pour les modals de candidature
const [showLetterModal, setShowLetterModal] = useState(false);
const [selectedCandidature, setSelectedCandidature] = useState(null);

 // Modal message (ajoute ces deux lignes)
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);

  // Modal profil et changement mot de passe
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    ancienMotDePasse: "",
    nouveauMotDePasse: "",
    confirmationMotDePasse: ""
  });
  const [passwordError, setPasswordError] = useState("");

  // États pour ChiffresClef et MotDuMaire
const [chiffresClef, setChiffresClef] = useState({
  habitants: 28500,
  superficie: 560,
  villages: 12,
  projetsRealises: 15
});
const [motDuMaire, setMotDuMaire] = useState({
  photo: "",
  prenom: "Abdoulaye",
  nom: "Diop",
  slogan: "Ensemble, cultivons l'avenir de Kafountine",
  sesMots: "",
  fonction: "Maire de Kafountine"
});
const [infrastructures, setInfrastructures] = useState({
  ecolesPrimaires: 0,
  cem: 0,
  lycees: 0,
  casesSante: 0,
  marches: 0
});
const [selectedPhoto, setSelectedPhoto] = useState(null);
const [photoPreview, setPhotoPreview] = useState(null);

  // Données principales
  const [projets, setProjets] = useState([]);
  const [actualites, setActualites] = useState([]);
  const [services, setServices] = useState([]);
  const [candidatures, setCandidatures] = useState([]);
  const [galerie, setGalerie] = useState([]);
  const [stats, setStats] = useState({
    projets: 0,
    actualites: 0,
    services: 0,
    candidatures: 0,
    messages: 0,
    vuesTotal: 0
  });

  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    contenu: "",
    status: "a_venir",
    budget: "",
    dateDebut: "",
    dateFin: "",
    categorie: "",
    localisation: "",
    nom: "",
    prix: "",
    auteur: "Service Communication",
    avancement: 0
  });

// pour les services 
const [serviceFormData, setServiceFormData] = useState({
  nom: "",
  description: "",
  categorie: "",
  sousCategorie: "autre",
  prix: "",
  typeTarif: "fixe",
  dureeTraitement: "1 jours",
  documentsRequis: [],
  procedure: [{ etape: 1, instruction: "" }]
});

  const [userFormData, setUserFormData] = useState({
    email: "",
    motDePasse: "",
    nom: "",
    prenom: "",
    role: "admin"
  });

  // Récupérer les données
  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        setCurrentUser(user);
        setUserRole(user.role);
      }

      // ✅ AJOUTER chiffresRes et motMaireRes dans le Promise.all
      const [projetsRes, actualitesRes, servicesRes, candidaturesRes, galerieRes, messagesRes, chiffresRes, motMaireRes,infrastructuresRes] = await Promise.all([
        api.get("/projets"),
        api.get("/actualites"),
        api.get("/services"),
        api.get("/candidatures"),
        api.get("/galerie"),
        api.get("/messages"),
        api.get("/chiffres-clef"),
        api.get("/mot-du-maire")
        ,api.get("/infrastructures")
      ]);

      setProjets(projetsRes.data.data || []);
      setActualites(actualitesRes.data.data || []);
      setServices(servicesRes.data.data || []);
      setCandidatures(candidaturesRes.data.data || []);
      setGalerie(galerieRes.data.data || []);
      setMessages(messagesRes.data.data || []);
      setChiffresClef(chiffresRes.data.data);
      setMotDuMaire(motMaireRes.data.data);
      setInfrastructures(infrastructuresRes.data.data);

      const totalVues = (actualitesRes.data.data || []).reduce((acc, a) => acc + (a.vues || 0), 0);
      setStats({
        projets: (projetsRes.data.data || []).length,
        actualites: (actualitesRes.data.data || []).length,
        services: (servicesRes.data.data || []).length,
        candidatures: (candidaturesRes.data.data || []).length,
        messages: (messagesRes.data.data || []).length,
        vuesTotal: totalVues
      });

      if (userRole === "super_admin") {
        await fetchAdminData();
      }
    } catch (error) {
      console.error("Erreur chargement données:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminData = async () => {
    try {
      const [subscribersRes, usersRes] = await Promise.all([
        api.get("/newsletter"),
        api.get("/admin/utilisateurs")
      ]);
      setNewsletterSubscribers(subscribersRes.data.data || []);
      setUtilisateurs(usersRes.data.data || []);
    } catch (error) {
      console.error("Erreur chargement données admin:", error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/admin/login");
      return;
    }
    fetchData();
  }, [navigate]);

  // Filtrer les données
  const filteredProjets = projets.filter(p => {
    const matchSearch = p.titre?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === "all" || p.statut === filterStatus;
    return matchSearch && matchStatus;
  });

  const filteredActualites = actualites.filter(a =>
    a.titre?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredServices = services.filter(s =>
    s.nom?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCandidatures = candidatures.filter(c =>
    c.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.prenom?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMessages = messages.filter(m =>
    m.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.prenom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredUtilisateurs = utilisateurs.filter(u =>
    u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.nom?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredNewsletter = newsletterSubscribers.filter(s =>
    s.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Copier tous les emails newsletter
  const copyAllEmails = () => {
    const emails = newsletterSubscribers.map(s => s.email).join(", ");
    navigator.clipboard.writeText(emails);
    alert(`${newsletterSubscribers.length} emails copiés dans le presse-papier !`);
  };

  // Marquer un message comme lu
  const markMessageAsRead = async (id) => {
    try {
      await api.put(`/messages/${id}/lu`);
      await fetchData();
    } catch (error) {
      console.error("Erreur lors du marquage:", error);
    }
  };
// CRUD ChiffresClef
const handleUpdateChiffresClef = async (e) => {
  e.preventDefault();
  try {
    await api.put("/chiffres-clef", chiffresClef);
    alert("Chiffres clés mis à jour avec succès !");
    setShowModal(false);
    await fetchData();
  } catch (error) {
    console.error("Erreur mise à jour:", error);
    alert(error.response?.data?.message || "Erreur lors de la mise à jour");
  }
};

/// CRUD MotDuMaire - Version corrigée avec photo
const handleUpdateMotDuMaire = async (e) => {
  e.preventDefault();
  
  // Créer FormData pour envoyer la photo
  const formData = new FormData();
  formData.append("prenom", motDuMaire.prenom);
  formData.append("nom", motDuMaire.nom);
  formData.append("fonction", motDuMaire.fonction);
  formData.append("slogan", motDuMaire.slogan);
  formData.append("sesMots", motDuMaire.sesMots);
  
  // Ajouter la photo si une nouvelle a été sélectionnée
  if (selectedPhoto) {
    formData.append("photo", selectedPhoto);
    console.log("Photo à uploader:", selectedPhoto.name);
  } else {
    console.log("Aucune nouvelle photo sélectionnée");
  }
  
  try {
    const response = await api.put("/mot-du-maire", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    
    console.log("Réponse:", response.data);
    
    if (response.data.success) {
      alert("Mot du maire mis à jour avec succès !");
      setShowModal(false);
      setSelectedPhoto(null);
      setPhotoPreview(null);
      await fetchData();
    }
  } catch (error) {
    console.error("Erreur mise à jour:", error);
    alert(error.response?.data?.message || "Erreur lors de la mise à jour");
  }
};
const handleUpdateInfrastructures = async (e) => {
  e.preventDefault();
  try {
    await api.put("/infrastructures", infrastructures);
    alert("Infrastructures mises à jour avec succès !");
    setShowModal(false);
    await fetchData();
  } catch (error) {
    console.error("Erreur mise à jour:", error);
    alert(error.response?.data?.message || "Erreur lors de la mise à jour");
  }
};

const openInfrastructuresModal = () => {
  setModalMode("edit");
  setModalType("infrastructures");
  setShowModal(true);
};
// Upload photo du maire
// Upload photo du maire
const handleUploadPhotoMaire = async () => {
  if (!selectedPhoto) {
    alert("Veuillez sélectionner une photo");
    return;
  }
  
  const formData = new FormData();
  formData.append("photo", selectedPhoto);
  
  try {
    const response = await api.post("/mot-du-maire/upload-photo", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    
    console.log("Upload response:", response.data);
    
    if (response.data.success) {
      alert("Photo du maire mise à jour avec succès !");
      // Recharger les données
      await fetchData();
      setSelectedPhoto(null);
      setPhotoPreview(null);
    } else {
      alert("Erreur lors de l'upload");
    }
  } catch (error) {
    console.error("Erreur upload photo:", error);
    alert(error.response?.data?.message || "Erreur lors de l'upload");
  }
};

// Ouvrir modal d'édition des chiffres clés
const openChiffresModal = () => {
  setModalMode("edit");
  setModalType("chiffres");
  setShowModal(true);
};

// Ouvrir modal d'édition du mot du maire
const openMotMaireModal = () => {
  setModalMode("edit");
  setModalType("motMaire");
  setShowModal(true);
};

  // Répondre à un message
  const replyToMessage = async (id, reponse) => {
    const reponseText = prompt("Votre réponse :");
    if (reponseText) {
      try {
        await api.post(`/messages/${id}/repondre`, { reponse: reponseText });
        alert("Réponse envoyée !");
        await fetchData();
      } catch (error) {
        console.error("Erreur lors de l'envoi:", error);
      }
    }
  };

  // Supprimer un message
  const deleteMessage = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce message ?")) {
      try {
        await api.delete(`/messages/${id}`);
        await fetchData();
      } catch (error) {
        console.error("Erreur suppression:", error);
      }
    }
  };
// ✅ AJOUTER CES FONCTIONS ICI
// Marquer une candidature comme lue
const markCandidatureAsRead = async (id) => {
  try {
    await api.put(`/candidatures/${id}/lu`);
    await fetchData();
  } catch (error) {
    console.error("Erreur lors du marquage:", error);
  }
};

// Ouvrir le modal de lettre de motivation
const openLetterModal = (candidature) => {
  setSelectedCandidature(candidature);
  setShowLetterModal(true);
  if (!candidature.estLu) {
    markCandidatureAsRead(candidature._id);
  }
};

  // Ouvrir le modal de lecture complète du message
  const openMessageModal = (message) => {
    setSelectedMessage(message);
    setShowMessageModal(true);
    if (!message.estLu) {
      markMessageAsRead(message._id);
    }
  };

  // Fermer le modal
  const closeMessageModal = () => {
    setShowMessageModal(false);
    setSelectedMessage(null);
  };

  // Changer le mot de passe
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError("");

    if (passwordData.nouveauMotDePasse !== passwordData.confirmationMotDePasse) {
      setPasswordError("Les nouveaux mots de passe ne correspondent pas");
      return;
    }

    if (passwordData.nouveauMotDePasse.length < 6) {
      setPasswordError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    try {
      await api.put("/admin/changer-mot-de-passe", {
        ancienMotDePasse: passwordData.ancienMotDePasse,
        nouveauMotDePasse: passwordData.nouveauMotDePasse
      });
      alert("Mot de passe modifié avec succès !");
      setShowPasswordModal(false);
      setPasswordData({ ancienMotDePasse: "", nouveauMotDePasse: "", confirmationMotDePasse: "" });
    } catch (error) {
      setPasswordError(error.response?.data?.message || "Erreur lors du changement de mot de passe");
    }
  };

  // CRUD Utilisateurs
  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/utilisateurs", userFormData);
      setShowModal(false);
      await fetchAdminData();
      setUserFormData({ email: "", motDePasse: "", nom: "", prenom: "", role: "admin" });
      alert("Utilisateur créé avec succès");
    } catch (error) {
      alert(error.response?.data?.message || "Erreur lors de la création");
    }
  };

  const handleUpdateUser = async (id, userData) => {
    try {
      await api.put(`/admin/utilisateurs/${id}`, userData);
      await fetchAdminData();
    } catch (error) {
      alert(error.response?.data?.message || "Erreur lors de la modification");
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
      try {
        await api.delete(`/admin/utilisateurs/${id}`);
        await fetchAdminData();
      } catch (error) {
        alert(error.response?.data?.message || "Erreur lors de la suppression");
      }
    }
  };

  const handleDeleteSubscriber = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet abonné ?")) {
      try {
        await api.delete(`/newsletter/${id}`);
        await fetchAdminData();
      } catch (error) {
        alert(error.response?.data?.message || "Erreur lors de la suppression");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");  // ← Redirige vers page d'accueil
};

  const handleDelete = async (type, id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet élément ?")) {
      try {
        if (type === "projets") await api.delete(`/projets/${id}`);
        if (type === "actualites") await api.delete(`/actualites/${id}`);
        if (type === "services") await api.delete(`/services/${id}`);
        if (type === "candidatures") await api.delete(`/candidatures/${id}`);
        if (type === "galerie") await api.delete(`/galerie/${id}`);
        await fetchData();
      } catch (error) {
        console.error("Erreur suppression:", error);
        alert("Erreur lors de la suppression");
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/candidatures/${id}/statut`, { statut: newStatus });
      await fetchData();
    } catch (error) {
      console.error("Erreur mise à jour statut:", error);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      en_attente: { class: "status-warning", text: "En attente", icon: "fa-hourglass-half" },
      en_cours: { class: "status-warning", text: "En cours", icon: "fa-spinner" },
      validee: { class: "status-success", text: "Validée", icon: "fa-check-circle" },
      refusee: { class: "status-danger", text: "Refusée", icon: "fa-times-circle" },
      termine: { class: "status-success", text: "Terminé", icon: "fa-check-circle" },
      a_venir: { class: "status-info", text: "À venir", icon: "fa-clock" }
    };
    return badges[status] || badges.en_attente;
  };

  const openAddModal = (type) => {
    setModalMode("add");
    setModalType(type);
    setCurrentItemId(null);
    setSelectedImage(null);
    setImagePreview(null);
    setVideoUrl("");
    setMediaType("image");
    setFormData({
      titre: "",
      description: "",
      contenu: "",
      status: "a_venir",
      budget: "",
      dateDebut: "",
      dateFin: "",
      categorie: "",
      localisation: "",
      nom: "",
      prix: "",
      auteur: "Service Communication",
      avancement: 0
    });
    // Reset pour services
  setServiceFormData({
    nom: "",
    description: "",
    categorie: "",
    sousCategorie: "autre",
    prix: "",
    typeTarif: "fixe",
    dureeTraitement: "1 jours",
    documentsRequis: [],
    procedure: [{ etape: 1, instruction: "" }]
  });
    setShowModal(true);
  };

  const openEditModal = async (type, item) => {
    setModalMode("edit");
    setModalType(type);
    setCurrentItemId(item._id);
    
    if (type === "projets") {
      setFormData({
        titre: item.titre || "",
        description: item.description || "",
        status: item.statut || "a_venir",
        budget: item.budget || "",
        dateDebut: item.dateDebut ? item.dateDebut.split("T")[0] : "",
        dateFin: item.dateFin ? item.dateFin.split("T")[0] : "",
        categorie: item.categorie || "",
        localisation: item.localisation || "",
        contenu: "",
        nom: "",
        prix: "",
        auteur: "",
        avancement: item.avancement || 0
      });
      setImagePreview(item.image ? `http://localhost:5000${item.image}` : null);
      setSelectedImage(null);
      setMediaType("image");
    } else if (type === "actualites") {
      setFormData({
        titre: item.titre || "",
        description: "",
        contenu: item.contenu || "",
        status: "",
        budget: "",
        dateDebut: "",
        dateFin: "",
        categorie: item.categorie || "",
        localisation: "",
        nom: "",
        prix: "",
        auteur: item.auteur || "Service Communication",
        avancement: 0
      });
      if (item.typeMedia === "video" && item.videoUrl) {
        setMediaType("video");
        setVideoUrl(item.videoUrl);
        setImagePreview(null);
      } else if (item.image) {
        setMediaType("image");
        setImagePreview(`http://localhost:5000${item.image}`);
        setSelectedImage(null);
        setVideoUrl("");
      }
    } else if (type === "services") {
  setServiceFormData({
    nom: item.nom || "",
    description: item.description || "",
    categorie: item.categorie || "",
    sousCategorie: item.sousCategorie || "autre",
    prix: item.prix || "",
    typeTarif: item.typeTarif || "fixe",
    dureeTraitement: item.dureeTraitement || "1 jours",
    documentsRequis: item.documentsRequis || [],
    procedure: item.procedure || [{ etape: 1, instruction: "" }]
  });
} else if (type === "galerie") {
      setFormData({
        titre: item.titre || "",
        description: item.description || "",
        contenu: "",
        status: "",
        budget: "",
        dateDebut: "",
        dateFin: "",
        categorie: item.categorie || "",
        localisation: "",
        nom: "",
        prix: "",
        auteur: item.auteur || "Mairie de Kafountine",
        avancement: 0
      });
      setImagePreview(item.image ? `http://localhost:5000${item.image}` : null);
      setSelectedImage(null);
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === "projets") {
        const formDataToSend = new FormData();
        formDataToSend.append("titre", formData.titre);
        formDataToSend.append("description", formData.description);
        formDataToSend.append("statut", formData.status);
        formDataToSend.append("budget", parseInt(formData.budget) || 0);
        formDataToSend.append("dateDebut", formData.dateDebut);
        formDataToSend.append("dateFin", formData.dateFin);
        formDataToSend.append("categorie", formData.categorie);
        formDataToSend.append("localisation", formData.localisation);
        formDataToSend.append("avancement", formData.avancement);
        if (selectedImage) formDataToSend.append("image", selectedImage);
        
        if (modalMode === "add") {
          await api.post("/projets", formDataToSend, { headers: { "Content-Type": "multipart/form-data" } });
        } else {
          await api.put(`/projets/${currentItemId}`, formDataToSend, { headers: { "Content-Type": "multipart/form-data" } });
        }
      } else if (modalType === "actualites") {
        const formDataToSend = new FormData();
        formDataToSend.append("titre", formData.titre);
        formDataToSend.append("contenu", formData.contenu);
        formDataToSend.append("categorie", formData.categorie);
        formDataToSend.append("auteur", formData.auteur);
        formDataToSend.append("typeMedia", mediaType);
        
        if (mediaType === "video") {
          formDataToSend.append("videoUrl", videoUrl);
        } else if (selectedImage) {
          formDataToSend.append("image", selectedImage);
        }
        
        if (modalMode === "add") {
          await api.post("/actualites", formDataToSend, { headers: { "Content-Type": "multipart/form-data" } });
        } else {
          await api.put(`/actualites/${currentItemId}`, formDataToSend, { headers: { "Content-Type": "multipart/form-data" } });
        }
      } else if (modalType === "services") {
  const serviceData = {
    nom: serviceFormData.nom,
    description: serviceFormData.description,
    categorie: serviceFormData.categorie,
    sousCategorie: serviceFormData.sousCategorie,
    prix: parseInt(serviceFormData.prix) || 0,
    typeTarif: serviceFormData.typeTarif,
    dureeTraitement: serviceFormData.dureeTraitement,
    documentsRequis: serviceFormData.documentsRequis,
    procedure: serviceFormData.procedure
  };
  
  if (modalMode === "add") {
    await api.post("/services", serviceData);
  } else {
    await api.put(`/services/${currentItemId}`, serviceData);
  }
} else if (modalType === "galerie") {
        const formDataToSend = new FormData();
        formDataToSend.append("titre", formData.titre);
        formDataToSend.append("description", formData.description);
        formDataToSend.append("categorie", formData.categorie);
        formDataToSend.append("auteur", formData.auteur);
        if (selectedImage) formDataToSend.append("image", selectedImage);
        
        if (modalMode === "add") {
          await api.post("/galerie", formDataToSend, { headers: { "Content-Type": "multipart/form-data" } });
        } else {
          await api.put(`/galerie/${currentItemId}`, formDataToSend, { headers: { "Content-Type": "multipart/form-data" } });
        }
      }
      
      setShowModal(false);
      await fetchData();
    } catch (error) {
      console.error("Erreur sauvegarde:", error);
      alert(error.response?.data?.message || "Erreur lors de la sauvegarde");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUserFormChange = (e) => {
    const { name, value } = e.target;
    setUserFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };
  // ======== FONCTIONS POUR LES SERVICES ========
const handleServiceInputChange = (e) => {
  const { name, value } = e.target;
  setServiceFormData(prev => ({ ...prev, [name]: value }));
};

const handleAddDocument = () => {
  const nouveauDocument = prompt("Entrez le document requis :");
  if (nouveauDocument && nouveauDocument.trim()) {
    setServiceFormData({
      ...serviceFormData,
      documentsRequis: [...serviceFormData.documentsRequis, nouveauDocument.trim()]
    });
  }
};

const handleRemoveDocument = (index) => {
  const newDocuments = serviceFormData.documentsRequis.filter((_, i) => i !== index);
  setServiceFormData({ ...serviceFormData, documentsRequis: newDocuments });
};

const handleAddEtape = () => {
  const nouvelleEtape = {
    etape: serviceFormData.procedure.length + 1,
    instruction: ""
  };
  setServiceFormData({
    ...serviceFormData,
    procedure: [...serviceFormData.procedure, nouvelleEtape]
  });
};

const handleRemoveEtape = (index) => {
  const newProcedure = serviceFormData.procedure.filter((_, i) => i !== index);
  const renumberedProcedure = newProcedure.map((etape, idx) => ({
    ...etape,
    etape: idx + 1
  }));
  setServiceFormData({ ...serviceFormData, procedure: renumberedProcedure });
};

const handleEtapeChange = (index, value) => {
  const newProcedure = [...serviceFormData.procedure];
  newProcedure[index].instruction = value;
  setServiceFormData({ ...serviceFormData, procedure: newProcedure });
};

  if (loading) {
    return <div className="loading-container">Chargement...</div>;
  }

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <i className="fas fa-landmark"></i>
            <h2>Admin</h2>
          </div>
          <p>Mairie de Kafountine</p>
        </div>
        
        <nav className="sidebar-nav">
  <button className={`sidebar-link ${activeTab === "dashboard" ? "active" : ""}`} onClick={() => setActiveTab("dashboard")}>
    <i className="fas fa-chart-pie"></i> Tableau de bord
  </button>
  <button className={`sidebar-link ${activeTab === "projets" ? "active" : ""}`} onClick={() => setActiveTab("projets")}>
    <i className="fas fa-hard-hat"></i> Projets
  </button>
  <button className={`sidebar-link ${activeTab === "actualites" ? "active" : ""}`} onClick={() => setActiveTab("actualites")}>
    <i className="fas fa-newspaper"></i> Actualités
  </button>
  <button className={`sidebar-link ${activeTab === "services" ? "active" : ""}`} onClick={() => setActiveTab("services")}>
    <i className="fas fa-concierge-bell"></i> Services
  </button>
  <button className={`sidebar-link ${activeTab === "galerie" ? "active" : ""}`} onClick={() => setActiveTab("galerie")}>
    <i className="fas fa-images"></i> Galerie
  </button>
  
  {/* NOUVEAUX BOUTONS */}
  <button className={`sidebar-link ${activeTab === "chiffres" ? "active" : ""}`} onClick={() => setActiveTab("chiffres")}>
    <i className="fas fa-chart-simple"></i> Chiffres clés
  </button>
  <button className={`sidebar-link ${activeTab === "motMaire" ? "active" : ""}`} onClick={() => setActiveTab("motMaire")}>
    <i className="fas fa-user-tie"></i> Mot du maire
  </button>
  
  <button className={`sidebar-link ${activeTab === "candidatures" ? "active" : ""}`} onClick={() => setActiveTab("candidatures")}>
    <i className="fas fa-graduation-cap"></i> Candidatures
  </button>
  <button className={`sidebar-link ${activeTab === "messages" ? "active" : ""}`} onClick={() => setActiveTab("messages")}>
    <i className="fas fa-envelope"></i> Messages
  </button>
  <button className={`sidebar-link ${activeTab === "infrastructures" ? "active" : ""}`} onClick={() => setActiveTab("infrastructures")}>
  <i className="fas fa-building"></i> Infrastructures
</button>
  {userRole === "super_admin" && (
    <>
      <button className={`sidebar-link ${activeTab === "utilisateurs" ? "active" : ""}`} onClick={() => setActiveTab("utilisateurs")}>
        <i className="fas fa-users"></i> Utilisateurs
      </button>
      <button className={`sidebar-link ${activeTab === "newsletter" ? "active" : ""}`} onClick={() => setActiveTab("newsletter")}>
        <i className="fas fa-envelope"></i> Newsletter
      </button>
    </>
  )}
</nav>

        <div className="sidebar-footer">
          <button className="profile-btn" onClick={() => setShowProfileModal(true)}>
            <i className="fas fa-user-circle"></i> {currentUser?.prenom || "Admin"} {currentUser?.nom || ""}
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i> Déconnexion
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">
        <div className="dashboard-header">
          <h1><i className="fas fa-tachometer-alt"></i> Dashboard Administrateur</h1>
          <div className="admin-info" onClick={() => setShowProfileModal(true)}>
            <div className="admin-avatar"><i className="fas fa-user-circle"></i></div>
            <span>{currentUser?.prenom || "Admin"} {currentUser?.nom || ""}</span>
          </div>
        </div>

        {(activeTab !== "dashboard") && (
          <div className="search-bar">
            <i className="fas fa-search"></i>
            <input type="text" placeholder={`Rechercher dans ${activeTab}...`} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            {searchTerm && <button onClick={() => setSearchTerm("")} className="clear-search"><i className="fas fa-times"></i></button>}
          </div>
        )}

        {activeTab === "projets" && (
          <div className="filters-bar">
            <label><i className="fas fa-filter"></i> Statut :</label>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="all">Tous</option>
              <option value="en_cours">En cours</option>
              <option value="termine">Terminé</option>
              <option value="a_venir">À venir</option>
            </select>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="dashboard-tab">
            <div className="stats-grid">
              <div className="stat-card"><div className="stat-icon"><i className="fas fa-hard-hat"></i></div><div className="stat-value">{stats.projets}</div><div className="stat-label">Projets</div></div>
              <div className="stat-card"><div className="stat-icon"><i className="fas fa-newspaper"></i></div><div className="stat-value">{stats.actualites}</div><div className="stat-label">Actualités</div></div>
              <div className="stat-card"><div className="stat-icon"><i className="fas fa-concierge-bell"></i></div><div className="stat-value">{stats.services}</div><div className="stat-label">Services</div></div>
              <div className="stat-card"><div className="stat-icon"><i className="fas fa-images"></i></div><div className="stat-value">{galerie.length}</div><div className="stat-label">Galerie</div></div>
              <div className="stat-card"><div className="stat-icon"><i className="fas fa-graduation-cap"></i></div><div className="stat-value">{stats.candidatures}</div><div className="stat-label">Candidatures</div></div>
              <div className="stat-card"><div className="stat-icon"><i className="fas fa-envelope"></i></div><div className="stat-value">{stats.messages}</div><div className="stat-label">Messages</div></div>
              <div className="stat-card"><div className="stat-icon"><i className="fas fa-eye"></i></div><div className="stat-value">{stats.vuesTotal}</div><div className="stat-label">Vues totales</div></div>
            </div>
            {/* Dans le dashboard-tab, après les stats-grid */}
          {activeTab === "dashboard" && (
  <>
    <div className="admin-shortcuts">
      <h3><i className="fas fa-cog"></i> Administration rapide</h3>
      <div className="shortcuts-grid">
        <button className="shortcut-card" onClick={openChiffresModal}>
          <i className="fas fa-chart-line"></i>
          <span>Chiffres clés</span>
        </button>
        <button className="shortcut-card" onClick={openMotMaireModal}>
          <i className="fas fa-user-tie"></i>
          <span>Mot du maire</span>
        </button>
      </div>
    </div>
    {/* Reste du dashboard... */}
  </>
          )}
            <div className="recent-section">
              <h3><i className="fas fa-clock"></i> Derniers messages</h3>
              <table className="data-table">
                <thead><tr><th>Nom</th><th>Email</th><th>Sujet</th><th>Date</th><th>Statut</th><th>Action</th></tr></thead>
                <tbody>
                  {messages.slice(0, 5).map(m => (
                    <tr key={m._id}>
                      <td>{m.prenom} {m.nom}</td>
                      <td>{m.email}</td>
                      <td>{m.sujet}</td>
                      <td>{new Date(m.createdAt).toLocaleDateString("fr-FR")}</td>
                      <td>{m.estLu ? <span className="badge status-success">Lu</span> : <span className="badge status-warning">Non lu</span>}</td>
                      <td><button className="btn-small" onClick={() => setActiveTab("messages")}>Voir</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {activeTab === "infrastructures" && (
  <div className="dashboard-tab">
    <div className="tab-header">
      <h2><i className="fas fa-building"></i> Infrastructures de la commune</h2>
      <button className="btn-add" onClick={openInfrastructuresModal}>
        <i className="fas fa-edit"></i> Modifier
      </button>
    </div>
    
    <div className="infrastructures-preview">
      <div className="infrastructures-grid-admin">
        <div className="infra-card-admin">
          <div className="infra-icon"><i className="fas fa-school"></i></div>
          <div className="infra-value">{infrastructures?.ecolesPrimaires || 0}</div>
          <div className="infra-label">Écoles primaires</div>
        </div>
        <div className="infra-card-admin">
          <div className="infra-icon"><i className="fas fa-chalkboard-user"></i></div>
          <div className="infra-value">{infrastructures?.cem || 0}</div>
          <div className="infra-label">CEM</div>
        </div>
        <div className="infra-card-admin">
          <div className="infra-icon"><i className="fas fa-graduation-cap"></i></div>
          <div className="infra-value">{infrastructures?.lycees || 0}</div>
          <div className="infra-label">Lycées</div>
        </div>
        <div className="infra-card-admin">
          <div className="infra-icon"><i className="fas fa-hospital-user"></i></div>
          <div className="infra-value">{infrastructures?.casesSante || 0}</div>
          <div className="infra-label">Cases de santé</div>
        </div>
        <div className="infra-card-admin">
          <div className="infra-icon"><i className="fas fa-store"></i></div>
          <div className="infra-value">{infrastructures?.marches || 0}</div>
          <div className="infra-label">Marchés</div>
        </div>
      </div>
    </div>
  </div>
)}
        {/* TABLEAU PROJETS */}
        {activeTab === "projets" && (
          <div className="dashboard-tab">
            <div className="tab-header">
              <h2><i className="fas fa-hard-hat"></i> Gestion des projets</h2>
              <button className="btn-add" onClick={() => openAddModal("projets")}><i className="fas fa-plus"></i> Nouveau projet</button>
            </div>
            <table className="data-table">
              <thead><tr><th>Titre</th><th>Budget</th><th>Localisation</th><th>Statut</th><th>Avancement</th><th>Actions</th></tr></thead>
              <tbody>
                {filteredProjets.map(p => (
                  <tr key={p._id}>
                    <td>{p.titre}</td>
                    <td>{p.budget?.toLocaleString()} FCFA</td>
                    <td>{p.localisation || "-"}</td>
                    <td><span className={`badge ${getStatusBadge(p.statut).class}`}><i className={`fas ${getStatusBadge(p.statut).icon}`}></i> {getStatusBadge(p.statut).text}</span></td>
                    <td>{p.avancement || 0}%</td>
                    <td className="actions">
                      <button className="btn-edit" onClick={() => openEditModal("projets", p)}><i className="fas fa-edit"></i></button>
                      <button className="btn-delete" onClick={() => handleDelete("projets", p._id)}><i className="fas fa-trash-alt"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TABLEAU ACTUALITÉS */}
        {activeTab === "actualites" && (
          <div className="dashboard-tab">
            <div className="tab-header">
              <h2><i className="fas fa-newspaper"></i> Gestion des actualités</h2>
              <button className="btn-add" onClick={() => openAddModal("actualites")}><i className="fas fa-plus"></i> Nouvelle actualité</button>
            </div>
            <table className="data-table">
              <thead><tr><th>Titre</th><th>Date</th><th>Catégorie</th><th>Type</th><th>Vues</th><th>Actions</th></tr></thead>
              <tbody>
                {filteredActualites.map(a => (
                  <tr key={a._id}>
                    <td>{a.titre}</td>
                    <td>{new Date(a.date).toLocaleDateString("fr-FR")}</td>
                    <td>{a.categorie}</td>
                    <td>{a.typeMedia === "video" ? <i className="fas fa-video"></i> : <i className="fas fa-image"></i>} {a.typeMedia === "video" ? "Vidéo" : "Image"}</td>
                    <td>{a.vues || 0}</td>
                    <td className="actions">
                      <button className="btn-edit" onClick={() => openEditModal("actualites", a)}><i className="fas fa-edit"></i></button>
                      <button className="btn-delete" onClick={() => handleDelete("actualites", a._id)}><i className="fas fa-trash-alt"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TABLEAU SERVICES */}
        {activeTab === "services" && (
          <div className="dashboard-tab">
            <div className="tab-header">
              <h2><i className="fas fa-concierge-bell"></i> Gestion des services</h2>
              <button className="btn-add" onClick={() => openAddModal("services")}><i className="fas fa-plus"></i> Nouveau service</button>
            </div>
            <table className="data-table">
              <thead><tr><th>Nom</th><th>Catégorie</th><th>Tarif</th><th>Actions</th></tr></thead>
              <tbody>
                {filteredServices.map(s => (
                  <tr key={s._id}>
                    <td>{s.nom}</td>
                    <td>{s.categorie}</td>
                    <td>{s.prix}</td>
                    <td className="actions">
                      <button className="btn-edit" onClick={() => openEditModal("services", s)}><i className="fas fa-edit"></i></button>
                      <button className="btn-delete" onClick={() => handleDelete("services", s._id)}><i className="fas fa-trash-alt"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TABLEAU GALERIE */}
        {activeTab === "galerie" && (
          <div className="dashboard-tab">
            <div className="tab-header">
              <h2><i className="fas fa-images"></i> Gestion de la galerie</h2>
              <button className="btn-add" onClick={() => openAddModal("galerie")}><i className="fas fa-plus"></i> Ajouter une photo</button>
            </div>
            <div className="galerie-grid-admin">
              {galerie.map(img => (
                <div key={img._id} className="galerie-card-admin">
                  <img src={`http://localhost:5000${img.image}`} alt={img.titre} />
                  <div className="galerie-info-admin">
                    <h4>{img.titre}</h4>
                    <p>{img.categorie}</p>
                    <div className="galerie-actions-admin">
                      <button className="btn-edit" onClick={() => openEditModal("galerie", img)}><i className="fas fa-edit"></i></button>
                      <button className="btn-delete" onClick={() => handleDelete("galerie", img._id)}><i className="fas fa-trash-alt"></i></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TABLEAU CANDIDATURES */}
{activeTab === "candidatures" && (
  <div className="dashboard-tab">
    <div className="tab-header">
      <h2><i className="fas fa-graduation-cap"></i> Gestion des candidatures</h2>
      <div className="candidatures-stats">
        <span className="stat-badge">
          <i className="fas fa-clock"></i> En attente: {candidatures.filter(c => c.statut === "en_attente").length}
        </span>
        <span className="stat-badge success">
          <i className="fas fa-check-circle"></i> Validées: {candidatures.filter(c => c.statut === "validee").length}
        </span>
        <span className="stat-badge danger">
          <i className="fas fa-times-circle"></i> Refusées: {candidatures.filter(c => c.statut === "refusee").length}
        </span>
      </div>
    </div>
    
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Candidat</th>
            <th>Contact</th>
            <th>Stage demandé</th>
            <th>Date</th>
            <th>Documents</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCandidatures.map(c => (
            <tr key={c._id} className={!c.estLu ? "unread-candidature" : ""}>
              <td>
                <div className="candidat-info">
                  <strong>{c.prenom} {c.nom}</strong>
                  {c.ecole && <small><i className="fas fa-school"></i> {c.ecole}</small>}
                </div>
              </td>
              <td>
                <div className="contact-info">
                  <div><i className="fas fa-envelope"></i> {c.email}</div>
                  {c.telephone && <div><i className="fas fa-phone"></i> {c.telephone}</div>}
                </div>
              </td>
              <td>
                <span className="stage-badge">{c.stageSouhaite || c.stage || "Non spécifié"}</span>
                {c.dureeStage && <small><i className="fas fa-clock"></i> {c.dureeStage}</small>}
              </td>
              <td>{new Date(c.createdAt).toLocaleDateString("fr-FR")}</td>
              <td className="document-actions">
  {c.cv && (
    <button 
      className="btn-download-cv" 
      onClick={() => window.open(`http://localhost:5000${c.cv}`, '_blank')}
      title="Voir le CV"
    >
      <i className="fas fa-file-pdf"></i> CV
    </button>
  )}
  {c.lettreMotivation && (
    <button 
      className="btn-view-letter" 
      onClick={() => window.open(`http://localhost:5000${c.lettreMotivation}`, '_blank')}
      title="Voir la lettre de motivation"
    >
      <i className="fas fa-envelope-open-text"></i> Lettre
    </button>
  )}
</td>
              <td>
                <select 
                  value={c.statut || c.status || "en_attente"} 
                  onChange={(e) => handleStatusChange(c._id, e.target.value)} 
                  className={`status-select ${c.statut || c.status || "en_attente"}`}
                >
                  <option value="en_attente">📋 En attente</option>
                  <option value="en_cours">🔄 En cours</option>
                  <option value="validee">✅ Validée</option>
                  <option value="refusee">❌ Refusée</option>
                </select>
              </td>
              <td className="actions">
                {!c.estLu && (
                  <button className="btn-mark-read" onClick={() => markCandidatureAsRead(c._id)} title="Marquer comme lue">
                    <i className="fas fa-check-double"></i>
                  </button>
                )}
                <button className="btn-delete" onClick={() => handleDelete("candidatures", c._id)} title="Supprimer">
                  <i className="fas fa-trash-alt"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    
    {filteredCandidatures.length === 0 && (
      <div className="no-results">
        <i className="fas fa-inbox"></i>
        <p>Aucune candidature trouvée</p>
      </div>
    )}
  </div>
)}

{/* MODAL LETTRE DE MOTIVATION - POUR AFFICHER LE PDF */}
{showLetterModal && selectedCandidature && (
  <div className="modal-overlay" onClick={() => setShowLetterModal(false)}>
    <div className="modal-content letter-modal" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <h3>
          <i className="fas fa-envelope-open-text"></i> 
          Lettre de motivation - {selectedCandidature.prenom} {selectedCandidature.nom}
        </h3>
        <button className="modal-close" onClick={() => setShowLetterModal(false)}>
          <i className="fas fa-times"></i>
        </button>
      </div>
      
      <div className="letter-content">
        <div className="candidature-info">
          <div className="info-row">
            <span className="info-label"><i className="fas fa-user"></i> Candidat :</span>
            <span>{selectedCandidature.prenom} {selectedCandidature.nom}</span>
          </div>
          <div className="info-row">
            <span className="info-label"><i className="fas fa-envelope"></i> Email :</span>
            <span>{selectedCandidature.email}</span>
          </div>
          {selectedCandidature.telephone && (
            <div className="info-row">
              <span className="info-label"><i className="fas fa-phone"></i> Téléphone :</span>
              <span>{selectedCandidature.telephone}</span>
            </div>
          )}
          <div className="info-row">
            <span className="info-label"><i className="fas fa-graduation-cap"></i> Stage :</span>
            <span>{selectedCandidature.stageSouhaite || selectedCandidature.stage}</span>
          </div>
          {selectedCandidature.ecole && (
            <div className="info-row">
              <span className="info-label"><i className="fas fa-school"></i> École :</span>
              <span>{selectedCandidature.ecole}</span>
            </div>
          )}
          <div className="info-row">
            <span className="info-label"><i className="fas fa-calendar"></i> Date :</span>
            <span>{new Date(selectedCandidature.createdAt).toLocaleString("fr-FR")}</span>
          </div>
        </div>
        
        <div className="letter-divider"></div>
        
        <div className="letter-body">
          <h4><i className="fas fa-file-pdf"></i> Aperçu de la lettre de motivation</h4>
          <div className="pdf-viewer">
            {selectedCandidature.lettreMotivation ? (
              <iframe
                src={`http://localhost:5000${selectedCandidature.lettreMotivation}`}
                title="Lettre de motivation"
                className="pdf-iframe"
              />
            ) : (
              <div className="no-pdf">
                <i className="fas fa-file-pdf"></i>
                <p>Aucune lettre de motivation disponible</p>
              </div>
            )}
          </div>
        </div>
        
        {selectedCandidature.lettreMotivation && (
          <div className="cv-download-section">
            <button 
              className="btn-download-cv-large" 
              onClick={() => window.open(`http://localhost:5000${selectedCandidature.lettreMotivation}`, '_blank')}
            >
              <i className="fas fa-download"></i> Télécharger la lettre de motivation
            </button>
          </div>
        )}
      </div>
      
      <div className="modal-buttons">
        <button className="btn-cancel" onClick={() => setShowLetterModal(false)}>Fermer</button>
        <button 
          className="btn-submit" 
          onClick={() => {
            window.location.href = `mailto:${selectedCandidature.email}`;
          }}
        >
          <i className="fas fa-reply"></i> Répondre par email
        </button>
      </div>
    </div>
  </div>
)}
        {/* TABLEAU MESSAGES */}
{activeTab === "messages" && (
  <div className="dashboard-tab">
    <div className="tab-header">
      <h2><i className="fas fa-envelope"></i> Gestion des messages</h2>
    </div>
    <div className="messages-stats">
      <p><i className="fas fa-envelope"></i> Total messages : <strong>{messages.length}</strong></p>
      <p><i className="fas fa-eye"></i> Non lus : <strong>{messages.filter(m => !m.estLu).length}</strong></p>
    </div>
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr><th>Nom</th><th>Email</th><th>Sujet</th><th>Message</th><th>Date</th><th>Statut</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {filteredMessages.map(m => (
            <tr key={m._id} className={!m.estLu ? "unread-message" : ""}>
              <td>{m.prenom} {m.nom}</td>
              <td>{m.email}</td>
              <td>{m.sujet}</td>
              <td className="message-cell">
                <div className="message-preview">
                  <span className="message-text">{m.message?.substring(0, 80)}...</span>
                  <button className="read-more-btn" onClick={() => openMessageModal(m)}>
                    Lire la suite <i className="fas fa-arrow-right"></i>
                  </button>
                </div>
              </td>
              <td>{new Date(m.createdAt).toLocaleDateString("fr-FR")}</td>
              <td>{m.estLu ? <span className="badge status-success">Lu</span> : <span className="badge status-warning">Non lu</span>}</td>
              <td className="actions">
                {!m.estLu && (
                  <button className="btn-small" onClick={() => markMessageAsRead(m._id)} title="Marquer comme lu">
                    <i className="fas fa-check"></i>
                  </button>
                )}
                <button className="btn-edit" onClick={() => replyToMessage(m._id)} title="Répondre">
                  <i className="fas fa-reply"></i>
                </button>
                <button className="btn-delete" onClick={() => deleteMessage(m._id)} title="Supprimer">
                  <i className="fas fa-trash-alt"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {filteredMessages.length === 0 && (
      <div className="no-results">
        <i className="fas fa-search"></i>
        <p>Aucun message trouvé</p>
      </div>
    )}
  </div>
)}

      {/* MODAL PROJETS/ACTUALITES/SERVICES/GALERIE */}
      {showModal && modalType !== "user" && modalType !== "" && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{modalMode === "add" ? "Ajouter" : "Modifier"} {
                modalType === "projets" ? "un projet" : 
                modalType === "actualites" ? "une actualité" : 
                modalType === "services" ? "un service" : 
                "une image"
              }</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              {/* FORMULAIRE PROJET */}
              {modalType === "projets" && (
                <>
                  <input type="text" name="titre" placeholder="Titre du projet" value={formData.titre} onChange={handleInputChange} required />
                  <textarea name="description" placeholder="Description" rows="3" value={formData.description} onChange={handleInputChange} required />
                  <input type="text" name="localisation" placeholder="Localisation" value={formData.localisation} onChange={handleInputChange} required />
                  <input type="number" name="budget" placeholder="Budget (FCFA)" value={formData.budget} onChange={handleInputChange} />
                  <input type="date" name="dateDebut" placeholder="Date début" value={formData.dateDebut} onChange={handleInputChange} />
                  <input type="date" name="dateFin" placeholder="Date fin" value={formData.dateFin} onChange={handleInputChange} />
                  <select name="categorie" value={formData.categorie} onChange={handleInputChange}>
                    <option value="">Catégorie</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Hydraulique">Hydraulique</option>
                    <option value="Éducation">Éducation</option>
                    <option value="Santé">Santé</option>
                    <option value="Agriculture">Agriculture</option>
                  </select>
                  <select name="status" value={formData.status} onChange={handleInputChange}>
                    <option value="a_venir">À venir</option>
                    <option value="en_cours">En cours</option>
                    <option value="termine">Terminé</option>
                  </select>
                  <input type="number" name="avancement" placeholder="Avancement (%)" min="0" max="100" value={formData.avancement} onChange={handleInputChange} />
                  <div className="file-upload">
                    <label>Image du projet</label>
                    <input type="file" accept="image/*" onChange={handleImageChange} />
                    {imagePreview && (
                      <div className="image-preview">
                        <img src={imagePreview} alt="Aperçu" />
                        <button type="button" onClick={() => { setImagePreview(null); setSelectedImage(null); }}>✕</button>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* FORMULAIRE ACTUALITÉ */}
              {modalType === "actualites" && (
                <>
                  <input type="text" name="titre" placeholder="Titre de l'actualité" value={formData.titre} onChange={handleInputChange} required />
                  <textarea name="contenu" placeholder="Contenu" rows="5" value={formData.contenu} onChange={handleInputChange} required />
                  <select name="categorie" value={formData.categorie} onChange={handleInputChange}>
                    <option value="">Catégorie</option>
                    <option value="Evenement">Événement</option>
                    <option value="Travaux">Travaux</option>
                    <option value="Economie">Économie</option>
                    <option value="Citoyennete">Citoyenneté</option>
                    <option value="Peche">Pêche</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Environnement">Environnement</option>
                    <option value="Formation">Formation</option>
                    <option value="Education">Éducation</option>
                    <option value="Culture">Culture</option>
                    <option value="Politique">Politique</option>
                    <option value="Sante">Santé</option>
                    <option value="Social">Social</option>
                    <option value="Sport">Sport</option>
                  </select>
                  <input type="text" name="auteur" placeholder="Auteur" value={formData.auteur} onChange={handleInputChange} />
                  <div className="media-type-selector">
                    <label>Type de média :</label>
                    <div className="radio-group">
                      <label>
                        <input type="radio" value="image" checked={mediaType === "image"} onChange={(e) => setMediaType(e.target.value)} />
                        <i className="fas fa-image"></i> Image
                      </label>
                      <label>
                        <input type="radio" value="video" checked={mediaType === "video"} onChange={(e) => setMediaType(e.target.value)} />
                        <i className="fas fa-video"></i> Vidéo (YouTube)
                      </label>
                    </div>
                  </div>
                  {mediaType === "image" ? (
                    <div className="file-upload">
                      <label>Image de l'actualité</label>
                      <input type="file" accept="image/*" onChange={handleImageChange} />
                      {imagePreview && (
                        <div className="image-preview">
                          <img src={imagePreview} alt="Aperçu" />
                          <button type="button" onClick={() => { setImagePreview(null); setSelectedImage(null); }}>✕</button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="video-url-input">
                      <label>Lien YouTube</label>
                      <input type="text" placeholder="https://www.youtube.com/watch?v=..." value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} />
                      <p className="helper-text">Collez l'URL de la vidéo YouTube</p>
                    </div>
                  )}
                </>
              )}

              {/* FORMULAIRE SERVICE - AVEC serviceFormData */}
{modalType === "services" && (
  <>
    <div className="form-row">
      <div className="form-group">
        <label><i className="fas fa-tag"></i> Nom du service *</label>
        <input type="text" name="nom" placeholder="Ex: Demande d'acte de naissance" value={serviceFormData.nom} onChange={handleServiceInputChange} required />
      </div>
      <div className="form-group">
        <label><i className="fas fa-euro-sign"></i> Prix / Tarif (FCFA) *</label>
        <input type="number" name="prix" placeholder="0" value={serviceFormData.prix} onChange={handleServiceInputChange} required />
      </div>
    </div>

    <div className="form-row">
      <div className="form-group">
        <label><i className="fas fa-folder"></i> Catégorie *</label>
        <select name="categorie" value={serviceFormData.categorie} onChange={handleServiceInputChange} required>
          <option value="">Sélectionnez une catégorie</option>
          <option value="etat_civil">État civil</option>
          <option value="taxe_communale">Taxe communale</option>
          <option value="urbanisme">Urbanisme</option>
          <option value="autre">Autre</option>
        </select>
      </div>
      <div className="form-group">
        <label><i className="fas fa-layer-group"></i> Sous-catégorie</label>
        <select name="sousCategorie" value={serviceFormData.sousCategorie} onChange={handleServiceInputChange}>
          <option value="autre">Autre</option>
          <option value="acte_naissance">Acte de naissance</option>
          <option value="certificat_residence">Certificat de résidence</option>
          <option value="certificat_mariage">Certificat de mariage</option>
          <option value="certificat_deces">Certificat de décès</option>
          <option value="extrait_acte">Extrait d'acte</option>
          <option value="taxe_vehicule">Taxe véhicule</option>
          <option value="taxe_moto">Taxe moto</option>
          <option value="taxe_pirogue">Taxe pirogue</option>
          <option value="taxe_commerce">Taxe commerce</option>
          <option value="taxe_terrain">Taxe terrain</option>
          <option value="patente">Patente</option>
        </select>
      </div>
    </div>

    <div className="form-group">
      <label><i className="fas fa-align-left"></i> Description *</label>
      <textarea name="description" rows="3" placeholder="Description détaillée du service..." value={serviceFormData.description} onChange={handleServiceInputChange} required />
    </div>

    <div className="form-row">
      <div className="form-group">
        <label><i className="fas fa-clock"></i> Délai de traitement</label>
        <input type="text" name="dureeTraitement" placeholder="Ex: 3-5 jours, 24h, 1 semaine" value={serviceFormData.dureeTraitement} onChange={handleServiceInputChange} />
      </div>
      <div className="form-group">
        <label><i className="fas fa-money-bill-wave"></i> Type de tarif</label>
        <select name="typeTarif" value={serviceFormData.typeTarif} onChange={handleServiceInputChange}>
          <option value="fixe">Fixe</option>
          <option value="variable">Variable</option>
          <option value="pourcentage">Pourcentage</option>
        </select>
      </div>
    </div>

    {/* DOCUMENTS REQUIS */}
    <div className="form-group">
      <label><i className="fas fa-file-alt"></i> Documents requis</label>
      <div className="documents-list">
        {serviceFormData.documentsRequis.map((doc, index) => (
          <div key={index} className="document-item">
            <span><i className="fas fa-file-pdf"></i> {doc}</span>
            <button type="button" className="btn-remove-small" onClick={() => handleRemoveDocument(index)}>
              <i className="fas fa-times"></i>
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="btn-add-small" onClick={handleAddDocument}>
        <i className="fas fa-plus"></i> Ajouter un document requis
      </button>
      <small className="helper-text">Ex: Pièce d'identité, certificat de résidence, etc.</small>
    </div>

    {/* PROCÉDURE À SUIVRE */}
    <div className="form-group">
      <label><i className="fas fa-list-ol"></i> Démarches à suivre</label>
      {serviceFormData.procedure.map((etape, index) => (
        <div key={index} className="procedure-step">
          <div className="step-number">Étape {etape.etape}</div>
          <textarea
            rows="2"
            placeholder={`Description de l'étape ${etape.etape}...`}
            value={etape.instruction}
            onChange={(e) => handleEtapeChange(index, e.target.value)}
          />
          {index > 0 && (
            <button type="button" className="btn-remove-step" onClick={() => handleRemoveEtape(index)}>
              <i className="fas fa-trash-alt"></i> Supprimer l'étape
            </button>
          )}
        </div>
      ))}
      <button type="button" className="btn-add-small" onClick={handleAddEtape}>
        <i className="fas fa-plus"></i> Ajouter une étape
      </button>
      <small className="helper-text">Décrivez les étapes à suivre pour obtenir ce service</small>
    </div>
  </>
)}
              {/* FORMULAIRE GALERIE */}
              {modalType === "galerie" && (
                <>
                  <input type="text" name="titre" placeholder="Titre de l'image" value={formData.titre} onChange={handleInputChange} required />
                  <textarea name="description" placeholder="Description" rows="3" value={formData.description} onChange={handleInputChange} />
                  <select name="categorie" value={formData.categorie} onChange={handleInputChange}>
                    <option value="evenements">Événements</option>
                    <option value="economie">Économie</option>
                    <option value="travaux">Travaux</option>
                    <option value="peche">Pêche</option>
                    <option value="agriculture">Agriculture</option>
                    <option value="environnement">Environnement</option>
                    <option value="citoyennete">Citoyenneté</option>
                    <option value="formations">Formations</option>
                    <option value="education">Éducation</option>
                    <option value="culture">Culture</option>
                    <option value="politique">Politique</option>
                    <option value="sport">Sport</option>
                    <option value="sante">Santé</option>
                    <option value="autre">Autre</option>
                  </select>
                  <input type="text" name="auteur" placeholder="Auteur" value={formData.auteur} onChange={handleInputChange} />
                  <div className="file-upload">
                    <label>Image *</label>
                    <input type="file" accept="image/*" onChange={handleImageChange} required={modalMode === "add"} />
                    {imagePreview && (
                      <div className="image-preview">
                        <img src={imagePreview} alt="Aperçu" />
                        <button type="button" onClick={() => { setImagePreview(null); setSelectedImage(null); }}>✕</button>
                      </div>
                    )}
                  </div>
                </>
              )}

              <div className="modal-buttons">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Annuler</button>
                <button type="submit" className="btn-submit">{modalMode === "add" ? "Créer" : "Modifier"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL LECTURE MESSAGE */}
      {showMessageModal && selectedMessage && (
        <div className="modal-overlay" onClick={closeMessageModal}>
          <div className="modal-content message-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><i className="fas fa-envelope-open-text"></i> Détail du message</h3>
              <button className="modal-close" onClick={closeMessageModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="message-modal-content">
              <div className="message-header-info">
                <div className="info-group">
                  <label><i className="fas fa-user"></i> Expéditeur :</label>
                  <span>{selectedMessage.prenom} {selectedMessage.nom}</span>
                </div>
                <div className="info-group">
                  <label><i className="fas fa-envelope"></i> Email :</label>
                  <span>{selectedMessage.email}</span>
                </div>
                <div className="info-group">
                  <label><i className="fas fa-phone"></i> Téléphone :</label>
                  <span>{selectedMessage.telephone || "Non renseigné"}</span>
                </div>
                <div className="info-group">
                  <label><i className="fas fa-tag"></i> Sujet :</label>
                  <span className="message-subject">{selectedMessage.sujet}</span>
                </div>
                <div className="info-group">
                  <label><i className="fas fa-calendar"></i> Date :</label>
                  <span>{new Date(selectedMessage.createdAt).toLocaleString("fr-FR")}</span>
                </div>
                <div className="info-group">
                  <label><i className="fas fa-flag"></i> Statut :</label>
                  <span>
                    {selectedMessage.estLu ? 
                      <span className="badge status-success">Lu</span> : 
                      <span className="badge status-warning">Non lu</span>
                    }
                  </span>
                </div>
              </div>
              
              <div className="message-body">
                <label><i className="fas fa-comment"></i> Message :</label>
                <div className="message-content-scroll">
                  {selectedMessage.message}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {showModal && modalType === "infrastructures" && (
  <div className="modal-overlay" onClick={() => setShowModal(false)}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <h3><i className="fas fa-building"></i> Modifier les infrastructures</h3>
        <button className="modal-close" onClick={() => setShowModal(false)}><i className="fas fa-times"></i></button>
      </div>
      <form onSubmit={handleUpdateInfrastructures} className="modal-form">
        <div className="form-group">
          <label><i className="fas fa-school"></i> Écoles primaires</label>
          <input type="number" value={infrastructures?.ecolesPrimaires || 0} onChange={(e) => setInfrastructures({...infrastructures, ecolesPrimaires: parseInt(e.target.value)})} required />
        </div>
        <div className="form-group">
          <label><i className="fas fa-chalkboard-user"></i> CEM</label>
          <input type="number" value={infrastructures?.cem || 0} onChange={(e) => setInfrastructures({...infrastructures, cem: parseInt(e.target.value)})} required />
        </div>
        <div className="form-group">
          <label><i className="fas fa-graduation-cap"></i> Lycées</label>
          <input type="number" value={infrastructures?.lycees || 0} onChange={(e) => setInfrastructures({...infrastructures, lycees: parseInt(e.target.value)})} required />
        </div>
        <div className="form-group">
          <label><i className="fas fa-hospital-user"></i> Cases de santé</label>
          <input type="number" value={infrastructures?.casesSante || 0} onChange={(e) => setInfrastructures({...infrastructures, casesSante: parseInt(e.target.value)})} required />
        </div>
        <div className="form-group">
          <label><i className="fas fa-store"></i> Marchés</label>
          <input type="number" value={infrastructures?.marches || 0} onChange={(e) => setInfrastructures({...infrastructures, marches: parseInt(e.target.value)})} required />
        </div>
        <div className="modal-buttons">
          <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Annuler</button>
          <button type="submit" className="btn-submit">Enregistrer</button>
        </div>
      </form>
    </div>
  </div>
)}
{/* MODAL ÉDITION CHIFFRES CLÉS */}
{showModal && modalType === "chiffres" && (
  <div className="modal-overlay" onClick={() => setShowModal(false)}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <h3><i className="fas fa-chart-simple"></i> Modifier les chiffres clés</h3>
        <button className="modal-close" onClick={() => setShowModal(false)}><i className="fas fa-times"></i></button>
      </div>
      <form onSubmit={handleUpdateChiffresClef} className="modal-form">
        <div className="form-group">
          <label>Habitants</label>
          <input 
            type="number" 
            value={chiffresClef?.habitants || ""} 
            onChange={(e) => setChiffresClef({...chiffresClef, habitants: parseInt(e.target.value)})}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Superficie (km²)</label>
          <input 
            type="number" 
            value={chiffresClef?.superficie || ""} 
            onChange={(e) => setChiffresClef({...chiffresClef, superficie: parseInt(e.target.value)})}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Nombre de villages</label>
          <input 
            type="number" 
            value={chiffresClef?.villages || ""} 
            onChange={(e) => setChiffresClef({...chiffresClef, villages: parseInt(e.target.value)})}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Projets réalisés</label>
          <input 
            type="number" 
            value={chiffresClef?.projetsRealises || ""} 
            onChange={(e) => setChiffresClef({...chiffresClef, projetsRealises: parseInt(e.target.value)})}
            required 
          />
        </div>
        
        <div className="modal-buttons">
          <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Annuler</button>
          <button type="submit" className="btn-submit">Enregistrer</button>
        </div>
      </form>
    </div>
  </div>
)}
{/* MODAL ÉDITION MOT DU MAIRE */}
{showModal && modalType === "motMaire" && (
  <div className="modal-overlay" onClick={() => setShowModal(false)}>
    <div className="modal-content motMaire-modal" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <h3><i className="fas fa-user-tie"></i> Modifier le mot du maire</h3>
        <button className="modal-close" onClick={() => setShowModal(false)}><i className="fas fa-times"></i></button>
      </div>
      
      <form onSubmit={handleUpdateMotDuMaire} className="modal-form">
        <div className="photo-upload-section">
  <label>Photo du maire</label>
  <div className="current-photo">
    {motDuMaire?.photo && motDuMaire.photo !== "" ? (
      <img 
        src={`http://localhost:5000${motDuMaire.photo}`} 
        alt="Maire actuel"
        style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover' }}
        onError={(e) => {
          console.error("Erreur chargement:", motDuMaire.photo);
          e.target.style.display = 'none';
        }}
      />
    ) : (
      <div className="no-photo">Aucune photo</div>
    )}
  </div>
  
  <div className="photo-upload">
    <input 
      type="file" 
      accept="image/*" 
      onChange={(e) => {
        const file = e.target.files[0];
        if (file) {
          console.log("Fichier sélectionné:", file.name, file.size);
          setSelectedPhoto(file);
          const reader = new FileReader();
          reader.onloadend = () => setPhotoPreview(reader.result);
          reader.readAsDataURL(file);
        }
      }}
    />
    {photoPreview && (
      <div className="photo-preview">
        <img src={photoPreview} alt="Aperçu" />
        <span style={{ fontSize: '12px', color: '#2e7d32' }}>
          ✓ Nouvelle photo sélectionnée (sera sauvegardée avec le formulaire)
        </span>
      </div>
    )}
  </div>
  <small className="helper-text">Format acceptés: JPG, PNG, GIF (max 5MB)</small>
</div>

        <hr className="form-divider" />
        
        <div className="form-group">
          <label>Prénom</label>
          <input 
            type="text" 
            value={motDuMaire?.prenom || ""} 
            onChange={(e) => setMotDuMaire({...motDuMaire, prenom: e.target.value})}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Nom</label>
          <input 
            type="text" 
            value={motDuMaire?.nom || ""} 
            onChange={(e) => setMotDuMaire({...motDuMaire, nom: e.target.value})}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Fonction</label>
          <input 
            type="text" 
            value={motDuMaire?.fonction || ""} 
            onChange={(e) => setMotDuMaire({...motDuMaire, fonction: e.target.value})}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Slogan</label>
          <input 
            type="text" 
            value={motDuMaire?.slogan || ""} 
            onChange={(e) => setMotDuMaire({...motDuMaire, slogan: e.target.value})}
            required 
            placeholder="Ex: Ensemble, cultivons l'avenir de Kafountine"
          />
        </div>
        
        <div className="form-group">
          <label>Message (Mot du maire)</label>
          <textarea 
            rows="6"
            value={motDuMaire?.sesMots || ""} 
            onChange={(e) => setMotDuMaire({...motDuMaire, sesMots: e.target.value})}
            required 
            placeholder="Message du maire..."
          />
        </div>
        
        <div className="modal-buttons">
          <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Annuler</button>
          <button type="submit" className="btn-submit">
            <i className="fas fa-save"></i> Enregistrer les modifications
          </button>
        </div>
      </form>
    </div>
  </div>
)}

{/* Après "messages" ou avant "utilisateurs" */}


        {/* TABLEAU UTILISATEURS */}
        {activeTab === "utilisateurs" && userRole === "super_admin" && (
          <div className="dashboard-tab">
            <div className="tab-header">
              <h2><i className="fas fa-users"></i> Gestion des utilisateurs</h2>
              <button className="btn-add" onClick={() => { setUserFormData({ email: "", motDePasse: "", nom: "", prenom: "", role: "admin" }); setShowModal(true); setModalType("user"); setModalMode("add"); }}>
                <i className="fas fa-plus"></i> Nouvel utilisateur
              </button>
            </div>
            <table className="data-table">
              <thead><tr><th>Email</th><th>Nom</th><th>Prénom</th><th>Rôle</th><th>Statut</th><th>Actions</th></tr></thead>
              <tbody>
                {filteredUtilisateurs.map(u => (
                  <tr key={u._id}>
                    <td>{u.email}</td>
                    <td>{u.nom || "-"}</td>
                    <td>{u.prenom || "-"}</td>
                    <td>{u.role === "super_admin" ? "Super Admin" : "Admin"}</td>
                    <td>{u.estActif ? <span className="badge status-success">Actif</span> : <span className="badge status-danger">Inactif</span>}</td>
                    <td className="actions">
                      <button className="btn-edit" onClick={() => handleUpdateUser(u._id, { estActif: !u.estActif })} title={u.estActif ? "Désactiver" : "Activer"}>
                        <i className={`fas ${u.estActif ? "fa-ban" : "fa-check"}`}></i>
                      </button>
                      {u._id !== currentUser?._id && (
                        <button className="btn-delete" onClick={() => handleDeleteUser(u._id)} title="Supprimer"><i className="fas fa-trash-alt"></i></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* ONGLET CHIFFRES CLÉS */}
{activeTab === "chiffres" && (
  <div className="dashboard-tab">
    <div className="tab-header">
      <h2><i className="fas fa-chart-simple"></i> Chiffres clés de la commune</h2>
      <button className="btn-add" onClick={openChiffresModal}>
        <i className="fas fa-edit"></i> Modifier
      </button>
    </div>
    
    <div className="chiffres-preview">
      <div className="chiffres-grid">
        <div className="chiffre-card">
          <div className="chiffre-icon"><i className="fas fa-users"></i></div>
          <div className="chiffre-value">{chiffresClef?.habitants?.toLocaleString() || "28 500"}+</div>
          <div className="chiffre-label">Habitants</div>
        </div>
        <div className="chiffre-card">
          <div className="chiffre-icon"><i className="fas fa-water"></i></div>
          <div className="chiffre-value">{chiffresClef?.superficie || "560"} km²</div>
          <div className="chiffre-label">Superficie</div>
        </div>
        <div className="chiffre-card">
          <div className="chiffre-icon"><i className="fas fa-tree"></i></div>
          <div className="chiffre-value">{chiffresClef?.villages || "12"}</div>
          <div className="chiffre-label">Villages</div>
        </div>
        <div className="chiffre-card">
          <div className="chiffre-icon"><i className="fas fa-hard-hat"></i></div>
          <div className="chiffre-value">{chiffresClef?.projetsRealises || "15"}+</div>
          <div className="chiffre-label">Projets réalisés</div>
        </div>
      </div>
      
      <div className="chiffres-info">
        <h4>Informations</h4>
        <p>Ces chiffres apparaissent sur la page d'accueil dans la section statistiques.</p>
        <p><strong>Dernière mise à jour :</strong> {chiffresClef?.updatedAt ? new Date(chiffresClef.updatedAt).toLocaleDateString("fr-FR") : "Jamais"}</p>
      </div>
    </div>
  </div>
)}

{/* ONGLET MOT DU MAIRE */}
{activeTab === "motMaire" && (
  <div className="dashboard-tab">
    <div className="tab-header">
      <h2><i className="fas fa-user-tie"></i> Mot du maire</h2>
      <button className="btn-add" onClick={openMotMaireModal}>
        <i className="fas fa-edit"></i> Modifier
      </button>
    </div>
    
    <div className="motMaire-preview">
      <div className="motMaire-header">
        <div className="motMaire-photo">
          {motDuMaire?.photo ? (
            <img src={`http://localhost:5000${motDuMaire.photo}`} alt="Maire" />
          ) : (
            <div className="photo-placeholder"><i className="fas fa-user-tie"></i></div>
          )}
        </div>
        <div className="motMaire-identity">
          <h3>{motDuMaire?.prenom || "Abdoulaye"} {motDuMaire?.nom || "Diop"}</h3>
          <p className="fonction">{motDuMaire?.fonction || "Maire de Kafountine"}</p>
          <p className="slogan">"{motDuMaire?.slogan || "Ensemble, cultivons l'avenir de Kafountine"}"</p>
        </div>
      </div>
      
      <div className="motMaire-message">
        <h4><i className="fas fa-quote-left"></i> Message</h4>
        <p>{motDuMaire?.sesMots || "Notre commune, bénie par une nature généreuse et bordée par l'océan, est une terre d'espoir et de développement. Avec votre participation active et notre engagement commun, nous ferons de Kafountine un modèle de transparence, de progrès et de paix en Casamance."}</p>
      </div>
      
      <div className="motMaire-info">
        <p><strong>Dernière mise à jour :</strong> {motDuMaire?.updatedAt ? new Date(motDuMaire.updatedAt).toLocaleDateString("fr-FR") : "Jamais"}</p>
      </div>
    </div>
  </div>
)}

        {/* TABLEAU NEWSLETTER */}
        {activeTab === "newsletter" && userRole === "super_admin" && (
          <div className="dashboard-tab">
            <div className="tab-header">
              <h2><i className="fas fa-envelope"></i> Liste des abonnés à la newsletter</h2>
              <button className="btn-add" onClick={copyAllEmails}>
                <i className="fas fa-copy"></i> Copier tous les emails
              </button>
            </div>
            <div className="newsletter-stats">
              <p><i className="fas fa-users"></i> Total abonnés : <strong>{newsletterSubscribers.length}</strong></p>
            </div>
            <table className="data-table">
              <thead><tr><th>Email</th><th>Date d'inscription</th><th>Statut</th><th>Actions</th></tr></thead>
              <tbody>
                {filteredNewsletter.map(s => (
                  <tr key={s._id}>
                    <td>{s.email}</td>
                    <td>{new Date(s.createdAt).toLocaleDateString("fr-FR")}</td>
                    <td>{s.estActif ? <span className="badge status-success">Actif</span> : <span className="badge status-danger">Inactif</span>}</td>
                    <td className="actions">
                      <button className="btn-delete" onClick={() => handleDeleteSubscriber(s._id)}><i className="fas fa-trash-alt"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredNewsletter.length === 0 && <div className="no-results"><i className="fas fa-search"></i><p>Aucun abonné trouvé</p></div>}
          </div>
        )}
      </main>

      {/* MODAL PROFIL */}
      {showProfileModal && (
        <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><i className="fas fa-user-circle"></i> Mon profil</h3>
              <button className="modal-close" onClick={() => setShowProfileModal(false)}><i className="fas fa-times"></i></button>
            </div>
            <div className="profile-content">
              <div className="profile-avatar"><i className="fas fa-user-circle"></i></div>
              <div className="profile-info">
                <p><strong>Email :</strong> {currentUser?.email}</p>
                <p><strong>Nom :</strong> {currentUser?.nom || "Non renseigné"}</p>
                <p><strong>Prénom :</strong> {currentUser?.prenom || "Non renseigné"}</p>
                <p><strong>Rôle :</strong> {currentUser?.role === "super_admin" ? "Super Administrateur" : "Administrateur"}</p>
              </div>
              <div className="profile-actions">
                <button className="btn-primary" onClick={() => { setShowProfileModal(false); setShowPasswordModal(true); }}>
                  <i className="fas fa-key"></i> Changer mon mot de passe
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CHANGEMENT MOT DE PASSE */}
      {showPasswordModal && (
        <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><i className="fas fa-key"></i> Changer mon mot de passe</h3>
              <button className="modal-close" onClick={() => setShowPasswordModal(false)}><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={handleChangePassword} className="modal-form">
              {passwordError && <div className="error-message">{passwordError}</div>}
              <input type="password" placeholder="Ancien mot de passe" value={passwordData.ancienMotDePasse} onChange={(e) => setPasswordData({ ...passwordData, ancienMotDePasse: e.target.value })} required />
              <input type="password" placeholder="Nouveau mot de passe" value={passwordData.nouveauMotDePasse} onChange={(e) => setPasswordData({ ...passwordData, nouveauMotDePasse: e.target.value })} required />
              <input type="password" placeholder="Confirmer le nouveau mot de passe" value={passwordData.confirmationMotDePasse} onChange={(e) => setPasswordData({ ...passwordData, confirmationMotDePasse: e.target.value })} required />
              <div className="modal-buttons">
                <button type="button" className="btn-cancel" onClick={() => setShowPasswordModal(false)}>Annuler</button>
                <button type="submit" className="btn-submit">Modifier</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CRÉATION UTILISATEUR */}
      {showModal && modalType === "user" && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><i className="fas fa-user-plus"></i> Nouvel utilisateur</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={handleCreateUser} className="modal-form">
              <input type="email" name="email" placeholder="Email *" value={userFormData.email} onChange={handleUserFormChange} required />
              <input type="password" name="motDePasse" placeholder="Mot de passe *" value={userFormData.motDePasse} onChange={handleUserFormChange} required />
              <input type="text" name="nom" placeholder="Nom" value={userFormData.nom} onChange={handleUserFormChange} />
              <input type="text" name="prenom" placeholder="Prénom" value={userFormData.prenom} onChange={handleUserFormChange} />
              <select name="role" value={userFormData.role} onChange={handleUserFormChange}>
                <option value="admin">Admin</option>
                <option value="super_admin">Super Admin</option>
              </select>
              <div className="modal-buttons">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Annuler</button>
                <button type="submit" className="btn-submit">Créer</button>
              </div>
            </form>
          </div>
        </div>
      )}

            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }

        .dashboard-container { display: flex; min-height: calc(100vh - 70px); background: #f1f5f9; }

        .sidebar { width: 280px; background: linear-gradient(180deg, #0f172a, #1e293b); color: white; display: flex; flex-direction: column; position: sticky; top: 0; height: 100vh; }
        .sidebar-header { padding: 30px 25px; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .sidebar-logo { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
        .sidebar-logo i { font-size: 32px; color: #f9a825; }
        .sidebar-logo h2 { font-size: 24px; font-weight: 700; }
        .sidebar-header p { font-size: 12px; opacity: 0.7; }
        .sidebar-nav { flex: 1; padding: 25px 0; }
        .sidebar-link { display: flex; align-items: center; gap: 12px; width: 100%; padding: 14px 25px; background: transparent; border: none; color: rgba(255,255,255,0.7); font-size: 15px; font-weight: 500; cursor: pointer; transition: all 0.3s; text-align: left; }
        .sidebar-link i { width: 22px; font-size: 18px; }
        .sidebar-link:hover { background: rgba(255,255,255,0.1); color: white; }
        .sidebar-link.active { background: rgba(45,122,74,0.2); border-left: 3px solid #2d7a4a; color: white; }
        .sidebar-footer { padding: 20px 25px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; gap: 10px; }
        .profile-btn { width: 100%; padding: 12px; background: rgba(249,168,37,0.2); border: 1px solid rgba(249,168,37,0.5); border-radius: 12px; color: #f9a825; cursor: pointer; transition: all 0.3s; display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 600; }
        .profile-btn:hover { background: rgba(249,168,37,0.3); transform: translateY(-2px); }
        .logout-btn { width: 100%; padding: 12px; background: rgba(239,68,68,0.2); border: 1px solid rgba(239,68,68,0.5); border-radius: 12px; color: #f87171; cursor: pointer; transition: all 0.3s; display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 600; }
        .logout-btn:hover { background: rgba(239,68,68,0.3); transform: translateY(-2px); }

        .dashboard-main { flex: 1; padding: 25px 35px; overflow-x: auto; }
        .dashboard-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; padding-bottom: 15px; border-bottom: 1px solid #e2e8f0; }
        .dashboard-header h1 { font-size: 28px; font-weight: 700; color: #1e293b; }
        .dashboard-header h1 i { color: #2d7a4a; margin-right: 12px; }
        .admin-info { display: flex; align-items: center; gap: 10px; background: white; padding: 8px 20px; border-radius: 50px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); cursor: pointer; transition: all 0.3s; }
        .admin-info:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .admin-avatar i { font-size: 24px; color: #2d7a4a; }

        .search-bar { background: white; border-radius: 50px; padding: 12px 20px; margin-bottom: 25px; display: flex; align-items: center; gap: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; }
        .search-bar i { color: #94a3b8; font-size: 18px; }
        .search-bar input { flex: 1; border: none; outline: none; font-size: 14px; }
        .clear-search { background: none; border: none; cursor: pointer; color: #94a3b8; font-size: 16px; }
        .filters-bar { background: white; border-radius: 12px; padding: 15px 20px; margin-bottom: 25px; display: flex; align-items: center; gap: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
        .filters-bar label { font-weight: 600; color: #1e293b; }
        .filters-bar select { padding: 8px 15px; border: 1px solid #e2e8f0; border-radius: 8px; outline: none; }

        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 25px; margin-bottom: 40px; }
        .stat-card { background: white; padding: 25px; border-radius: 20px; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,0.05); transition: all 0.3s; }
        .stat-card:hover { transform: translateY(-5px); box-shadow: 0 15px 30px rgba(0,0,0,0.1); }
        .stat-icon { font-size: 42px; color: #2d7a4a; margin-bottom: 12px; }
        .stat-value { font-size: 36px; font-weight: 800; color: #1e293b; }
        .stat-label { font-size: 14px; color: #64748b; margin-top: 8px; }

        .data-table { width: 100%; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.05); border-collapse: collapse; }
        .data-table th, .data-table td { padding: 15px; text-align: left; border-bottom: 1px solid #e2e8f0; }
        .data-table th { background: #f8fafc; font-weight: 700; color: #1e293b; }
        .data-table tr:hover { background: #f8fafc; }
        .unread-message { background: #fef3c7; }
        .unread-message:hover { background: #fde68a; }
        .actions { display: flex; gap: 10px; }

        .badge { padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; }
        .status-warning { background: #fef3c7; color: #d97706; }
        .status-success { background: #d1fae5; color: #059669; }
        .status-danger { background: #fee2e2; color: #dc2626; }
        .status-info { background: #dbeafe; color: #2563eb; }

        .btn-add { background: linear-gradient(135deg, #1a5c2e, #2d7a4a); color: white; border: none; padding: 10px 20px; border-radius: 30px; cursor: pointer; font-weight: 600; transition: all 0.3s; display: flex; align-items: center; gap: 8px; }
        .btn-add:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .btn-edit, .btn-delete, .btn-small { background: transparent; border: none; cursor: pointer; padding: 5px; border-radius: 8px; transition: all 0.3s; }
        .btn-edit { color: #2563eb; }
        .btn-edit:hover { background: #dbeafe; }
        .btn-delete { color: #dc2626; }
        .btn-delete:hover { background: #fee2e2; }
        .btn-small { background: #2d7a4a; color: white; padding: 5px 15px; border-radius: 20px; font-size: 12px; }

        .tab-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; }
        .tab-header h2 { font-size: 24px; font-weight: 700; color: #1e293b; }
        .tab-header h2 i { color: #2d7a4a; margin-right: 10px; }
        .recent-section h3 { font-size: 20px; font-weight: 700; color: #1e293b; margin-bottom: 20px; }
        .recent-section h3 i { color: #2d7a4a; margin-right: 10px; }
        .status-select { padding: 6px 12px; border-radius: 10px; border: 1px solid #e2e8f0; background: white; }
        .no-results { text-align: center; padding: 50px; background: white; border-radius: 16px; color: #64748b; }
        .no-results i { font-size: 48px; color: #cbd5e1; margin-bottom: 15px; }

        .messages-stats { background: white; padding: 15px 20px; border-radius: 12px; margin-bottom: 20px; display: flex; gap: 30px; }
        .messages-stats p { margin: 0; color: #1e293b; }
        .messages-stats i { color: #2d7a4a; margin-right: 8px; }
        .newsletter-stats { background: white; padding: 15px 20px; border-radius: 12px; margin-bottom: 20px; }
        .newsletter-stats p { margin: 0; color: #1e293b; }
        .newsletter-stats i { color: #2d7a4a; margin-right: 8px; }

        .profile-content { padding: 30px; text-align: center; }
        .profile-avatar i { font-size: 80px; color: #2d7a4a; margin-bottom: 20px; }
        .profile-info p { margin: 10px 0; text-align: left; background: #f8fafc; padding: 10px; border-radius: 8px; }
        .profile-actions { margin-top: 20px; display: flex; justify-content: center; }
        .btn-primary { background: linear-gradient(135deg, #1a5c2e, #2d7a4a); color: white; border: none; padding: 10px 20px; border-radius: 30px; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 8px; }

        .error-message { background: #fee2e2; color: #dc2626; padding: 12px 15px; border-radius: 12px; margin-bottom: 15px; font-size: 13px; text-align: center; }

        .galerie-grid-admin {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 25px;
        }
        .galerie-card-admin {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          transition: all 0.3s;
        }
        .galerie-card-admin:hover { transform: translateY(-4px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
        .galerie-card-admin img { width: 100%; height: 180px; object-fit: cover; }
        .galerie-info-admin { padding: 15px; }
        .galerie-info-admin h4 { font-size: 16px; font-weight: 600; color: #1e293b; margin-bottom: 5px; }
        .galerie-info-admin p { font-size: 12px; color: #64748b; margin-bottom: 10px; }
        .galerie-actions-admin { display: flex; gap: 10px; justify-content: flex-end; }

        /* MODAL STANDARD */
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); z-index: 1000; display: flex; align-items: center; justify-content: center; }
        .modal-content { background: white; border-radius: 24px; width: 550px; max-width: 90%; max-height: 85vh; overflow-y: auto; animation: modalFadeIn 0.3s ease; }
        @keyframes modalFadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 20px 25px; border-bottom: 1px solid #e2e8f0; }
        .modal-header h3 { font-size: 20px; font-weight: 700; color: #1e293b; }
        .modal-header h3 i { margin-right: 8px; color: #2d7a4a; }
        .modal-close { background: none; border: none; font-size: 20px; cursor: pointer; color: #94a3b8; transition: all 0.3s; }
        .modal-close:hover { color: #dc2626; }
        .modal-form { padding: 25px; display: flex; flex-direction: column; gap: 15px; }
        .modal-form input, .modal-form select, .modal-form textarea { padding: 12px 15px; border: 1px solid #e2e8f0; border-radius: 12px; font-size: 14px; transition: all 0.3s; }
        .modal-form input:focus, .modal-form select:focus, .modal-form textarea:focus { outline: none; border-color: #2d7a4a; box-shadow: 0 0 0 3px rgba(45,122,74,0.1); }
        .file-upload label { display: block; font-weight: 600; color: #1e293b; font-size: 14px; margin-bottom: 8px; }
        .file-upload input[type="file"] { padding: 10px; border: 1px dashed #e2e8f0; background: #f8fafc; cursor: pointer; }
        .image-preview { position: relative; margin-top: 10px; width: 100px; height: 100px; border-radius: 8px; overflow: hidden; }
        .image-preview img { width: 100%; height: 100%; object-fit: cover; }
        .image-preview button { position: absolute; top: 5px; right: 5px; background: rgba(0,0,0,0.5); color: white; border: none; border-radius: 50%; width: 20px; height: 20px; cursor: pointer; font-size: 12px; }
        .media-type-selector { margin-bottom: 10px; }
        .media-type-selector label { font-weight: 600; color: #1e293b; font-size: 14px; display: block; margin-bottom: 10px; }
        .radio-group { display: flex; gap: 20px; }
        .radio-group label { display: flex; align-items: center; gap: 8px; font-weight: normal; cursor: pointer; }
        .radio-group input { width: auto; margin: 0; }
        .video-url-input label { display: block; font-weight: 600; color: #1e293b; font-size: 14px; margin-bottom: 8px; }
        .helper-text { font-size: 11px; color: #94a3b8; margin-top: 5px; }
        .modal-buttons { display: flex; justify-content: flex-end; gap: 15px; margin-top: 10px; }
        .btn-cancel { padding: 10px 20px; background: #e2e8f0; border: none; border-radius: 30px; cursor: pointer; font-weight: 600; transition: all 0.3s; }
        .btn-cancel:hover { background: #cbd5e1; }
        .btn-submit { padding: 10px 25px; background: linear-gradient(135deg, #1a5c2e, #2d7a4a); color: white; border: none; border-radius: 30px; cursor: pointer; font-weight: 600; transition: all 0.3s; }
        .btn-submit:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }

        /* MODAL MESSAGE - AGrandi et stylisé */
        .message-modal { 
          max-width: 800px; 
          width: 100%; 
          border-radius: 28px;
          box-shadow: 0 25px 50px rgba(0,0,0,0.3);
        }
        .message-modal-content { 
          padding: 0; 
          max-height: 85vh; 
          overflow-y: auto; 
        }
        
        /* En-tête du message */
        .message-header-info { 
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
          padding: 25px 30px;
          border-bottom: 1px solid #e2e8f0;
        }
        .info-group { 
          display: flex; 
          margin-bottom: 14px; 
          flex-wrap: wrap;
          align-items: baseline;
        }
        .info-group:last-child { margin-bottom: 0; }
        .info-group label { 
          width: 130px; 
          font-weight: 700; 
          color: #1e293b;
          font-size: 14px;
        }
        .info-group label i { 
          width: 24px; 
          color: #2d7a4a; 
          margin-right: 10px;
          font-size: 16px;
        }
        .info-group span { 
          flex: 1; 
          color: #334155;
          font-size: 14px;
          line-height: 1.5;
        }
        .message-subject { 
          font-weight: 700; 
          color: #1a5c2e;
          background: #d1fae5;
          padding: 4px 12px;
          border-radius: 20px;
          display: inline-block;
        }
        
        /* Corps du message */
        .message-body { 
          padding: 25px 30px;
          background: white;
        }
        .message-body label { 
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700; 
          color: #1e293b; 
          margin-bottom: 15px;
          font-size: 16px;
        }
        .message-body label i { 
          font-size: 20px;
          color: #2d7a4a;
        }
        .message-content-scroll { 
          background: #f8fafc;
          padding: 25px;
          border-radius: 20px;
          max-height: 400px;
          overflow-y: auto;
          line-height: 1.8;
          color: #334155;
          white-space: pre-wrap;
          word-wrap: break-word;
          font-size: 15px;
          border: 1px solid #e2e8f0;
        }
        
        /* Réponse de l'admin */
        .message-reponse {
          margin: 0 30px 25px 30px;
          padding: 20px;
          background: linear-gradient(135deg, #d1fae5, #a7f3d0);
          border-radius: 20px;
          border-left: 4px solid #059669;
        }
        .message-reponse label { 
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700; 
          color: #065f46; 
          margin-bottom: 12px;
          font-size: 14px;
        }
        .message-reponse label i { 
          font-size: 18px;
        }
        .reponse-content { 
          color: #065f46; 
          line-height: 1.7;
          font-size: 14px;
        }
        .reponse-date { 
          font-size: 11px; 
          color: #047857; 
          margin-top: 12px; 
          font-style: italic;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        /* Actions du modal */
        .message-modal-actions { 
          display: flex; 
          justify-content: flex-end; 
          gap: 15px; 
          padding: 20px 30px;
          border-top: 1px solid #e2e8f0;
          background: #f8fafc;
        }
        .message-modal-actions .btn-primary,
        .message-modal-actions .btn-cancel {
          padding: 10px 25px;
          font-size: 14px;
        }
        .message-modal-actions .btn-primary i,
        .message-modal-actions .btn-cancel i {
          margin-right: 8px;
        }

        /* Scrollbar personnalisée */
        .message-content-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .message-content-scroll::-webkit-scrollbar-track {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .message-content-scroll::-webkit-scrollbar-thumb {
          background: #2d7a4a;
          border-radius: 10px;
        }
        .message-content-scroll::-webkit-scrollbar-thumb:hover {
          background: #1a5c2e;
        }

        .loading-container { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #f1f5f9; font-size: 18px; color: #1a5c2e; }

        @media (max-width: 768px) {
          .dashboard-container { flex-direction: column; }
          .sidebar { width: 100%; height: auto; position: relative; }
          .sidebar-nav { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; padding: 15px; }
          .sidebar-link { width: auto; padding: 10px 18px; border-radius: 30px; }
          .sidebar-link.active { border-left: none; background: rgba(45,122,74,0.3); }
          .dashboard-main { padding: 20px; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 15px; }
          .tab-header { flex-direction: column; gap: 15px; }
          .data-table { font-size: 12px; }
          .data-table th, .data-table td { padding: 10px; }
          .modal-content { width: 95%; }
          .messages-stats { flex-direction: column; gap: 10px; }
          .message-modal { max-width: 95%; }
          .info-group { flex-direction: column; }
          .info-group label { width: 100%; margin-bottom: 8px; }
          .message-header-info { padding: 20px; }
          .message-body { padding: 20px; }
          .message-content-scroll { padding: 18px; max-height: 300px; }
          .message-reponse { margin: 0 20px 20px 20px; }
          .message-modal-actions { padding: 15px 20px; }
          .message-modal-actions .btn-primary,
          .message-modal-actions .btn-cancel {
            padding: 8px 20px;
          }
        }
          /* Styles pour chiffres clés et mot du maire */
.admin-shortcuts {
  background: white;
  border-radius: 20px;
  padding: 25px;
  margin-bottom: 30px;
}
.admin-shortcuts h3 {
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 20px;
}
.admin-shortcuts h3 i {
  color: #2d7a4a;
  margin-right: 10px;
}
.shortcuts-grid {
  display: flex;
  gap: 20px;
}
.shortcut-card {
  flex: 1;
  background: linear-gradient(135deg, #e8f5e9, #e3f2fd);
  border: none;
  border-radius: 16px;
  padding: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s;
}
.shortcut-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}
.shortcut-card i {
  font-size: 48px;
  background: linear-gradient(135deg, #2e7d32, #1565c0);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.shortcut-card span {
  font-weight: 600;
  color: #1e293b;
}

.chiffres-preview, .motMaire-preview {
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}
.chiffres-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
  margin-bottom: 30px;
}
.chiffre-card {
  text-align: center;
  padding: 25px;
  background: #f8fafc;
  border-radius: 16px;
  transition: all 0.3s;
}
.chiffre-card:hover {
  transform: translateY(-5px);
  background: linear-gradient(135deg, #e8f5e9, #e3f2fd);
}
.chiffre-icon i {
  font-size: 48px;
  background: linear-gradient(135deg, #2e7d32, #1565c0);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 15px;
}
.chiffre-value {
  font-size: 36px;
  font-weight: 800;
  color: #1e293b;
  font-family: 'Playfair Display', serif;
}
.chiffre-label {
  font-size: 14px;
  color: #64748b;
  margin-top: 8px;
}
.chiffres-info, .motMaire-info {
  background: #f8fafc;
  padding: 20px;
  border-radius: 16px;
  margin-top: 20px;
}
.chiffres-info h4, .motMaire-message h4 {
  font-size: 16px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 10px;
}
.chiffres-info p, .motMaire-message p {
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}

.motMaire-header {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
}
.motMaire-photo {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  overflow: hidden;
  background: linear-gradient(135deg, #2e7d32, #1565c0);
  display: flex;
  align-items: center;
  justify-content: center;
}
.motMaire-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.photo-placeholder i {
  font-size: 80px;
  color: white;
}
.motMaire-identity h3 {
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 8px;
  font-family: 'Playfair Display', serif;
}
.motMaire-identity .fonction {
  color: #2e7d32;
  font-weight: 600;
  margin-bottom: 10px;
}
.motMaire-identity .slogan {
  color: #1565c0;
  font-style: italic;
  font-size: 14px;
}
.motMaire-message {
  background: #f8fafc;
  padding: 25px;
  border-radius: 16px;
  margin-bottom: 20px;
}
.motMaire-message h4 i {
  color: #2e7d32;
  margin-right: 10px;
}

.photo-upload-section {
  margin-bottom: 20px;
  padding: 15px;
  background: #f8fafc;
  border-radius: 12px;
}
.current-photo {
  margin-bottom: 15px;
}
.current-photo img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
}
.photo-preview {
  margin-top: 15px;
  display: flex;
  align-items: center;
  gap: 15px;
}
.photo-preview img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
}
.photo-preview button {
  background: #2e7d32;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 20px;
  cursor: pointer;
}

.form-group {
  margin-bottom: 15px;
}
.form-group label {
  display: block;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 8px;
  font-size: 14px;
}
.form-group input, .form-group textarea, .form-group select {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-size: 14px;
  transition: all 0.3s;
}
.form-group input:focus, .form-group textarea:focus {
  outline: none;
  border-color: #2e7d32;
  box-shadow: 0 0 0 3px rgba(46,125,50,0.1);
}
.motMaire-modal {
  max-width: 700px;
}

@media (max-width: 768px) {
  .chiffres-grid { grid-template-columns: repeat(2, 1fr); }
  .shortcuts-grid { flex-direction: column; }
  .motMaire-header { flex-direction: column; text-align: center; }
  .motMaire-photo { margin: 0 auto; }
}
  .btn-upload-photo {
  background: linear-gradient(135deg, #2e7d32, #1565c0);
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.btn-upload-photo:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(46,125,50,0.3);
}

.form-divider {
  margin: 15px 0;
  border: none;
  border-top: 1px solid #e2e8f0;
}

.helper-text {
  display: block;
  margin-top: 8px;
  font-size: 11px;
  color: #94a3b8;
}

.photo-preview {
  margin-top: 15px;
  padding: 15px;
  background: #f8fafc;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.photo-preview img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #2e7d32;
}

.current-photo {
  margin-bottom: 15px;
}

.current-photo img {
  border: 3px solid #2e7d32;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}
  /* Changer la couleur des icônes dans la sidebar */
.sidebar-link i {
  color: #f9a825 !important;  /* Jaune doré - remplacez par la couleur de votre choix */
}
  
  /* Candidatures styles */
.candidatures-stats {
  display: flex;
  gap: 15px;
}

.stat-badge {
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  background: #f1f5f9;
  color: #475569;
}

.stat-badge i {
  margin-right: 6px;
}

.stat-badge.success {
  background: #d1fae5;
  color: #059669;
}

.stat-badge.danger {
  background: #fee2e2;
  color: #dc2626;
}

.candidat-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.candidat-info strong {
  color: #1e293b;
  font-size: 14px;
}

.candidat-info small {
  font-size: 11px;
  color: #64748b;
}

.candidat-info small i {
  margin-right: 4px;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
}

.contact-info div {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #475569;
}

.contact-info i {
  width: 16px;
  color: #2d7a4a;
}

.stage-badge {
  display: inline-block;
  padding: 4px 12px;
  background: #e0e7ff;
  color: #4338ca;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 4px;
}

.document-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn-download-cv, .btn-view-letter {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn-download-cv {
  background: #fee2e2;
  color: #dc2626;
}

.btn-download-cv:hover {
  background: #fecaca;
  transform: translateY(-2px);
}

.btn-view-letter {
  background: #dbeafe;
  color: #2563eb;
}

.btn-view-letter:hover {
  background: #bfdbfe;
  transform: translateY(-2px);
}

.btn-mark-read {
  background: #d1fae5;
  color: #059669;
  border: none;
  padding: 5px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-mark-read:hover {
  background: #a7f3d0;
  transform: scale(1.05);
}

.unread-candidature {
  background: #fffbeb;
  font-weight: 500;
}

.unread-candidature:hover {
  background: #fef3c7;
}

.status-select {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  border: none;
}

.status-select.en_attente {
  background: #fef3c7;
  color: #d97706;
}

.status-select.en_cours {
  background: #dbeafe;
  color: #2563eb;
}

.status-select.validee {
  background: #d1fae5;
  color: #059669;
}

.status-select.refusee {
  background: #fee2e2;
  color: #dc2626;
}

/* Modal lettre de motivation */
.letter-modal {
  max-width: 700px;
  width: 90%;
}

.letter-content {
  padding: 25px;
  max-height: 60vh;
  overflow-y: auto;
}

.candidature-info {
  background: #f8fafc;
  padding: 20px;
  border-radius: 16px;
  margin-bottom: 20px;
}

.info-row {
  display: flex;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.info-row:last-child {
  margin-bottom: 0;
}

.info-label {
  width: 130px;
  font-weight: 600;
  color: #1e293b;
  font-size: 13px;
}

.info-label i {
  width: 20px;
  color: #2d7a4a;
  margin-right: 8px;
}

.info-row span:last-child {
  flex: 1;
  color: #475569;
  font-size: 13px;
}

.letter-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
  margin: 20px 0;
}

.letter-body h4 {
  font-size: 16px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.letter-body h4 i {
  color: #2d7a4a;
}

.letter-text {
  background: #f8fafc;
  padding: 25px;
  border-radius: 16px;
  line-height: 1.8;
  color: #334155;
  white-space: pre-wrap;
  word-wrap: break-word;
  font-size: 14px;
  max-height: 300px;
  overflow-y: auto;
}

.cv-download-section {
  margin-top: 20px;
  text-align: center;
}

.btn-download-cv-large {
  background: linear-gradient(135deg, #dc2626, #ef4444);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 30px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.btn-download-cv-large:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(220,38,38,0.3);
}

.table-responsive {
  overflow-x: auto;
}

@media (max-width: 768px) {
  .candidatures-stats {
    flex-wrap: wrap;
  }
  .info-label {
    width: 100%;
    margin-bottom: 5px;
  }
  .document-actions {
    flex-direction: column;
  }
}
  /* Styles pour la section Infrastructures dans le Dashboard */
.infrastructures-preview {
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.infrastructures-grid-admin {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 25px;
  margin-bottom: 30px;
}

.infra-card-admin {
  text-align: center;
  padding: 25px;
  background: #f8fafc;
  border-radius: 16px;
  transition: all 0.3s;
}

.infra-card-admin:hover {
  transform: translateY(-5px);
  background: linear-gradient(135deg, #e8f5e9, #e3f2fd);
}

.infra-icon {
  font-size: 48px;
  background: linear-gradient(135deg, #2e7d32, #1565c0);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 15px;
}

.infra-value {
  font-size: 42px;
  font-weight: 800;
  color: #1e293b;
  font-family: 'Playfair Display', serif;
  margin: 10px 0;
}

.infra-label {
  font-size: 14px;
  color: #64748b;
  font-weight: 500;
}

/* Responsive pour le dashboard */
@media (max-width: 992px) {
  .infrastructures-grid-admin {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .infrastructures-grid-admin {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
  
  .infra-value {
    font-size: 32px;
  }
  
  .infra-icon {
    font-size: 36px;
  }
}

@media (max-width: 480px) {
  .infrastructures-grid-admin {
    grid-template-columns: 1fr;
  }
}
  /* Styles pour l'affichage du PDF dans le modal */
.pdf-viewer {
  width: 100%;
  height: 500px;
  border-radius: 12px;
  overflow: hidden;
  background: #f1f5f9;
  margin-top: 15px;
}

.pdf-iframe {
  width: 100%;
  height: 100%;
  border: none;
}

.no-pdf {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: #94a3b8;
}

.no-pdf i {
  font-size: 64px;
  margin-bottom: 15px;
}

.no-pdf p {
  font-size: 14px;
}
      `}</style>
    </div>
  );
}