import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function Stages() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("demande");
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    dateNaissance: "",
    lieuNaissance: "",
    niveauEtude: "",
    etablissement: "",
    specialite: "",
    anneeEtude: "",
    stageSouhaite: "",
    dureeSouhaitee: "",
    dateDebutSouhaitee: "",
    message: ""
  });
  const [cv, setCv] = useState(null);
  const [lettreMotivation, setLettreMotivation] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [candidatureId, setCandidatureId] = useState(null);
  const [followupEmail, setFollowupEmail] = useState("");
  const [candidaturesList, setCandidaturesList] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [offres, setOffres] = useState([]);

  useEffect(() => {
    setIsVisible(true);
    fetchOffres();
  }, []);

  const fetchOffres = async () => {
    try {
      const response = await api.get("/stages/offres");
      setOffres(response.data.data || [
        {
          id: 1,
          titre: "Stage Communication digitale",
          departement: "Communication",
          duree: "3 mois",
          description: "Gestion des réseaux sociaux, création de contenu, community management"
        },
        {
          id: 2,
          titre: "Stage Développement web",
          departement: "Informatique",
          duree: "4 mois",
          description: "Développement d'applications web, maintenance du site de la mairie"
        },
        {
          id: 3,
          titre: "Stage Ressources Humaines",
          departement: "RH",
          duree: "2 mois",
          description: "Gestion des dossiers du personnel, recrutement, organisation"
        },
        {
          id: 4,
          titre: "Stage Comptabilité",
          departement: "Finances",
          duree: "3 mois",
          description: "Tenue de la comptabilité, préparation des budgets, facturation"
        }
      ]);
    } catch (error) {
      console.error("Erreur chargement offres:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!cv) {
      setError("Veuillez sélectionner votre CV");
      setLoading(false);
      return;
    }
    if (!lettreMotivation) {
      setError("Veuillez sélectionner votre lettre de motivation");
      setLoading(false);
      return;
    }

    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
      if (formData[key]) {
        formDataToSend.append(key, formData[key]);
      }
    });
    formDataToSend.append("cv", cv);
    formDataToSend.append("lettreMotivation", lettreMotivation);

    try {
      const response = await api.post("/candidatures", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      
      setCandidatureId(response.data.data?.id || "STG-" + Math.floor(Math.random() * 10000));
      setSubmitted(true);
      
      setFormData({
        nom: "", prenom: "", email: "", telephone: "", dateNaissance: "", lieuNaissance: "",
        niveauEtude: "", etablissement: "", specialite: "", anneeEtude: "",
        stageSouhaite: "", dureeSouhaitee: "", dateDebutSouhaitee: "", message: ""
      });
      setCv(null);
      setLettreMotivation(null);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'envoi de la candidature");
    } finally {
      setLoading(false);
    }
  };

  // Fonction de suivi par EMAIL
  const handleFollowup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!followupEmail) {
      setError("Veuillez entrer votre adresse email");
      setLoading(false);
      return;
    }

    try {
      const response = await api.get(`/candidatures/suivi/${followupEmail}`);
      const candidatures = response.data.data;
      
      if (candidatures && candidatures.length > 0) {
        setCandidaturesList(candidatures);
        setShowResults(true);
      } else {
        setError("Aucune candidature trouvée avec cet email");
        setCandidaturesList([]);
        setShowResults(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la recherche");
      setCandidaturesList([]);
      setShowResults(false);
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (statut) => {
    const statusMap = {
      en_attente: { text: "En attente", class: "status-warning", icon: "fa-hourglass-half" },
      en_cours: { text: "En cours", class: "status-info", icon: "fa-spinner fa-spin" },
      validee: { text: "Validée", class: "status-success", icon: "fa-check-circle" },
      refusee: { text: "Refusée", class: "status-danger", icon: "fa-times-circle" }
    };
    return statusMap[statut] || statusMap.en_attente;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const resetForm = () => {
    setSubmitted(false);
    setCandidatureId(null);
    setFormData({
      nom: "", prenom: "", email: "", telephone: "", dateNaissance: "", lieuNaissance: "",
      niveauEtude: "", etablissement: "", specialite: "", anneeEtude: "",
      stageSouhaite: "", dureeSouhaitee: "", dateDebutSouhaitee: "", message: ""
    });
    setCv(null);
    setLettreMotivation(null);
  };

  return (
    <div className="stages-container">
      {/* HERO SECTION */}
      <div className="hero-stages">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? 'animate-fade-in' : ''}`}>Stages</h1>
          <p className={`hero-subtitle ${isVisible ? 'animate-slide-up' : ''}`}>
            Rejoignez l'équipe de la mairie pour un stage enrichissant
          </p>
        </div>
        <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
        </svg>
      </div>

      {/* OFFRE DISPONIBLES */}
      <div className="offres-section">
        <div className="container">
          <div className="section-header">
            <span><i className="fas fa-bullhorn"></i> Opportunités</span>
            <h2>Offres de stage disponibles</h2>
            <p>Découvrez les stages proposés par la mairie de Kafountine</p>
          </div>
          <div className="offres-grid">
            {offres.map((offre, index) => (
              <div key={offre.id} className={`offre-card fade-in-up`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="offre-header">
                  <h3>{offre.titre}</h3>
                  <span className="offre-departement">{offre.departement}</span>
                </div>
                <p className="offre-description">{offre.description}</p>
                <div className="offre-footer">
                  <span className="offre-duree"><i className="fas fa-hourglass-half"></i> {offre.duree}</span>
                  <button className="offre-btn" onClick={() => setActiveTab("demande")}>
                    Postuler <i className="fas fa-paper-plane"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="tabs-section">
        <div className="container">
          <div className="tabs-buttons">
            <button 
              className={`tab-btn ${activeTab === 'demande' ? 'active' : ''}`}
              onClick={() => { setActiveTab('demande'); setSubmitted(false); setError(""); setShowResults(false); }}
            >
              <i className="fas fa-file-alt"></i> Nouvelle demande
            </button>
            <button 
              className={`tab-btn ${activeTab === 'suivi' ? 'active' : ''}`}
              onClick={() => { setActiveTab('suivi'); setShowResults(false); setCandidaturesList([]); setError(""); setFollowupEmail(""); }}
            >
              <i className="fas fa-search"></i> Suivi candidature
            </button>
          </div>
        </div>
      </div>

      {/* CONTENU TABS */}
      <div className="tab-content">
        <div className="container">
          
          {/* FORMULAIRE DE DEMANDE */}
          {activeTab === 'demande' && (
            <div className={`form-container ${isVisible ? 'fade-in-up' : ''}`}>
              {!submitted ? (
                <>
                  <h2><i className="fas fa-pen-alt"></i> Formulaire de demande de stage</h2>
                  <p className="form-subtitle">Remplissez tous les champs obligatoires (*)</p>
                  
                  {error && (
                    <div className="error-message">
                      <i className="fas fa-exclamation-circle"></i> {error}
                    </div>
                  )}
                  
                  <form onSubmit={handleSubmit} className="stage-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-user"></i> Nom *</label>
                        <input type="text" name="nom" value={formData.nom} onChange={handleChange} required />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-user"></i> Prénom *</label>
                        <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} required />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-envelope"></i> Email *</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-phone"></i> Téléphone *</label>
                        <input type="tel" name="telephone" value={formData.telephone} onChange={handleChange} required />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-calendar"></i> Date de naissance *</label>
                        <input type="date" name="dateNaissance" value={formData.dateNaissance} onChange={handleChange} required />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-map-marker-alt"></i> Lieu de naissance *</label>
                        <input type="text" name="lieuNaissance" value={formData.lieuNaissance} onChange={handleChange} required />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-graduation-cap"></i> Niveau d'étude *</label>
                        <select name="niveauEtude" value={formData.niveauEtude} onChange={handleChange} required>
                          <option value="">Sélectionnez</option>
                          <option>Baccalauréat</option>
                          <option>Licence 1</option>
                          <option>Licence 2</option>
                          <option>Licence 3</option>
                          <option>Master 1</option>
                          <option>Master 2</option>
                          <option>Doctorat</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-calendar-alt"></i> Année d'étude *</label>
                        <input type="text" name="anneeEtude" value={formData.anneeEtude} onChange={handleChange} placeholder="Ex: 2024-2025" required />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-university"></i> Établissement *</label>
                        <input type="text" name="etablissement" value={formData.etablissement} onChange={handleChange} required />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-code-branch"></i> Spécialité / Filière *</label>
                        <input type="text" name="specialite" value={formData.specialite} onChange={handleChange} required />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-briefcase"></i> Stage souhaité *</label>
                        <input type="text" name="stageSouhaite" value={formData.stageSouhaite} onChange={handleChange} placeholder="Ex: Communication digitale" required />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-clock"></i> Durée souhaitée *</label>
                        <select name="dureeSouhaitee" value={formData.dureeSouhaitee} onChange={handleChange} required>
                          <option value="">Sélectionnez</option>
                          <option>1 mois</option>
                          <option>2 mois</option>
                          <option>3 mois</option>
                          <option>4 mois</option>
                          <option>6 mois</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-calendar-plus"></i> Date de début souhaitée *</label>
                        <input type="date" name="dateDebutSouhaitee" value={formData.dateDebutSouhaitee} onChange={handleChange} required />
                      </div>
                    </div>

                    <div className="form-group full-width">
                      <label><i className="fas fa-envelope-open-text"></i> Message / Motivation</label>
                      <textarea name="message" rows="4" value={formData.message} onChange={handleChange} placeholder="Expliquez pourquoi vous souhaitez effectuer votre stage à la mairie de Kafountine..."></textarea>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-file-pdf"></i> CV (PDF, DOC) *</label>
                        <input type="file" onChange={(e) => setCv(e.target.files[0])} accept=".pdf,.doc,.docx" required />
                        {cv && <span className="file-name"><i className="fas fa-check-circle"></i> {cv.name}</span>}
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-file-alt"></i> Lettre de motivation (PDF) *</label>
                        <input type="file" onChange={(e) => setLettreMotivation(e.target.files[0])} accept=".pdf,.doc,.docx" required />
                        {lettreMotivation && <span className="file-name"><i className="fas fa-check-circle"></i> {lettreMotivation.name}</span>}
                      </div>
                    </div>

                    <button type="submit" className="submit-btn" disabled={loading}>
                      {loading ? <><i className="fas fa-spinner fa-spin"></i> Envoi en cours...</> : <><i className="fas fa-paper-plane"></i> Envoyer ma candidature</>}
                    </button>
                  </form>
                </>
              ) : (
                <div className="success-message">
                  <div className="success-icon"><i className="fas fa-check-circle"></i></div>
                  <h2>Candidature envoyée avec succès !</h2>
                  <p>Votre demande a bien été enregistrée.</p>
                  <div className="candidature-id">
                    <span>Votre email de suivi :</span>
                    <strong>{formData.email}</strong>
                  </div>
                  <p className="info-text">Utilisez cet email pour suivre l'état de votre candidature.</p>
                  <div className="success-buttons">
                    <button onClick={() => { setActiveTab("suivi"); setFollowupEmail(formData.email); }} className="btn-followup"><i className="fas fa-search"></i> Suivre ma candidature</button>
                    <button onClick={resetForm} className="btn-new"><i className="fas fa-plus"></i> Nouvelle demande</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SUIVI CANDIDATURE PAR EMAIL - AFFICHAGE DE TOUTES LES CANDIDATURES */}
          {activeTab === 'suivi' && (
            <div className={`followup-container ${isVisible ? 'fade-in-up' : ''}`}>
              {!showResults ? (
                <>
                  <h2><i className="fas fa-search"></i> Suivi de candidature</h2>
                  <p>Entrez votre adresse email pour connaître l'état de vos demandes</p>
                  
                  {error && (
                    <div className="error-message">
                      <i className="fas fa-exclamation-circle"></i> {error}
                    </div>
                  )}
                  
                  <form onSubmit={handleFollowup} className="followup-form">
                    <div className="form-group">
                      <label><i className="fas fa-envelope"></i> Adresse email *</label>
                      <input 
                        type="email" 
                        placeholder="votre@email.com" 
                        value={followupEmail}
                        onChange={(e) => setFollowupEmail(e.target.value)}
                        required 
                      />
                    </div>
                    <button type="submit" className="submit-btn" disabled={loading}>
                      {loading ? <><i className="fas fa-spinner fa-spin"></i> Recherche...</> : <><i className="fas fa-search"></i> Voir mes candidatures</>}
                    </button>
                  </form>
                  
                  <div className="info-box">
                    <p><i className="fas fa-lightbulb"></i> Entrez l'email que vous avez utilisé lors de votre candidature.</p>
                  </div>
                </>
              ) : (
                <div className="results-container">
                  <div className="results-header">
                    <h2><i className="fas fa-file-alt"></i> Mes candidatures</h2>
                    <p>Email : <strong>{followupEmail}</strong></p>
                    <div className="results-actions">
                      <button className="btn-back-search" onClick={() => { setShowResults(false); setCandidaturesList([]); setFollowupEmail(""); setError(""); }}>
                        <i className="fas fa-arrow-left"></i> Nouvelle recherche
                      </button>
                      <button className="btn-new-candidature" onClick={() => setActiveTab("demande")}>
                        <i className="fas fa-plus"></i> Nouvelle candidature
                      </button>
                    </div>
                  </div>
                  
                  {candidaturesList.length === 0 ? (
                    <div className="no-results">
                      <i className="fas fa-folder-open"></i>
                      <p>Aucune candidature trouvée</p>
                    </div>
                  ) : (
                    <div className="candidatures-list">
                      {candidaturesList.map((candidature, index) => {
                        const statusInfo = getStatusInfo(candidature.statut);
                        return (
                          <div key={candidature._id || index} className={`candidature-card ${statusInfo.class}`}>
                            <div className="candidature-header">
                              <div className="candidature-number">
                                <i className="fas fa-file-signature"></i>
                                <span>Candidature #{index + 1}</span>
                              </div>
                              <div className="candidature-status">
                                <i className={`fas ${statusInfo.icon}`}></i>
                                <span>{statusInfo.text}</span>
                              </div>
                            </div>
                            
                            <div className="candidature-details">
                              <div className="detail-row">
                                <i className="fas fa-briefcase"></i>
                                <strong>Stage souhaité :</strong>
                                <span>{candidature.stageSouhaite || candidature.stage || "Non spécifié"}</span>
                              </div>
                              <div className="detail-row">
                                <i className="fas fa-calendar"></i>
                                <strong>Date de candidature :</strong>
                                <span>{formatDate(candidature.createdAt)}</span>
                              </div>
                              <div className="detail-row">
                                <i className="fas fa-clock"></i>
                                <strong>Durée souhaitée :</strong>
                                <span>{candidature.dureeSouhaitee || "Non spécifiée"}</span>
                              </div>
                              <div className="detail-row">
                                <i className="fas fa-calendar-plus"></i>
                                <strong>Date de début :</strong>
                                <span>{formatDate(candidature.dateDebutSouhaitee) || "Non spécifiée"}</span>
                              </div>
                            </div>
                            
                            {candidature.commentaireAdmin && (
                              <div className="candidature-comment">
                                <i className="fas fa-comment-dots"></i>
                                <p><strong>Commentaire :</strong> {candidature.commentaireAdmin}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* FAQ SECTION */}
      <div className="faq-section">
        <div className="container">
          <div className="section-header">
            <span><i className="fas fa-question-circle"></i> Questions fréquentes</span>
            <h2>Foire aux questions</h2>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <h3><i className="fas fa-clipboard-list"></i> Quels sont les prérequis pour postuler ?</h3>
              <p>Être étudiant ou récemment diplômé (moins de 2 ans), avoir une convention de stage de votre établissement.</p>
            </div>
            <div className="faq-item">
              <h3><i className="fas fa-money-bill-wave"></i> Les stages sont-ils rémunérés ?</h3>
              <p>Oui, une gratification de stage est prévue selon la durée (minimum 50 000 FCFA/mois).</p>
            </div>
            <div className="faq-item">
              <h3><i className="fas fa-calendar-alt"></i> Quand postuler ?</h3>
              <p>Les candidatures sont ouvertes toute l'année. Les sessions principales sont en juin et novembre.</p>
            </div>
            <div className="faq-item">
              <h3><i className="fas fa-users"></i> Comment se déroule la sélection ?</h3>
              <p>Étude du dossier, puis entretien de motivation avec le responsable du service.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CONTACT */}
      <div className="contact-section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-text">
              <h2><i className="fas fa-question"></i> Une question ?</h2>
              <p>Contactez notre service des stages</p>
            </div>
            <div className="contact-info-stages">
              <div><i className="fas fa-phone"></i> +221 33 123 45 67</div>
              <div><i className="fas fa-envelope"></i> stages@kafountine.sn</div>
              <div><i className="fas fa-map-marker-alt"></i> Mairie de Kafountine - Service RH</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .hero-stages {
          position: relative;
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a, #3e8e5e);
          color: white;
          overflow: hidden;
          padding: 100px 20px 120px;
          text-align: center;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920') center/cover;
          opacity: 0.1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .hero-title {
          font-size: 64px;
          font-weight: 800;
          margin-bottom: 20px;
          letter-spacing: -1px;
        }

        .hero-subtitle {
          font-size: 20px;
          max-width: 600px;
          margin: 0 auto;
          opacity: 0.9;
          font-weight: 400;
        }

        .hero-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
        }

        .section-header {
          text-align: center;
          margin-bottom: 45px;
        }

        .section-header span {
          color: #2d7a4a;
          font-weight: 600;
          letter-spacing: 2px;
          font-size: 13px;
          text-transform: uppercase;
        }

        .section-header span i {
          margin-right: 6px;
        }

        .section-header h2 {
          font-size: 36px;
          font-weight: 700;
          color: #1e293b;
          margin: 12px 0;
        }

        .offres-section {
          padding: 70px 0;
          background: #f8fafc;
        }

        .offres-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
          gap: 35px;
        }

        .offre-card {
          background: white;
          border-radius: 24px;
          padding: 30px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          transition: all 0.3s;
          opacity: 0;
          transform: translateY(30px);
        }

        .offre-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 35px rgba(0,0,0,0.1);
        }

        .offre-card.fade-in-up {
          animation: fadeInUp 0.6s forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .offre-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .offre-header h3 {
          font-size: 20px;
          font-weight: 700;
          color: #1e293b;
        }

        .offre-departement {
          background: #d1fae5;
          color: #059669;
          padding: 5px 14px;
          border-radius: 25px;
          font-size: 11px;
          font-weight: 700;
        }

        .offre-description {
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 25px;
          font-size: 14px;
        }

        .offre-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .offre-duree {
          font-size: 13px;
          color: #64748b;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .offre-btn {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          color: white;
          border: none;
          padding: 10px 22px;
          border-radius: 30px;
          cursor: pointer;
          transition: all 0.3s;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .offre-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 15px rgba(0,0,0,0.1);
        }

        .tabs-section {
          background: white;
          padding: 35px 0 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .tabs-buttons {
          display: flex;
          justify-content: center;
          gap: 25px;
        }

        .tab-btn {
          padding: 12px 32px;
          background: transparent;
          border: none;
          font-size: 16px;
          font-weight: 600;
          color: #64748b;
          cursor: pointer;
          transition: all 0.3s;
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .tab-btn.active {
          color: #2d7a4a;
        }

        .tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #1a5c2e, #2d7a4a);
          border-radius: 3px;
        }

        .tab-content {
          padding: 70px 0;
          background: #f1f5f9;
          min-height: 600px;
        }

        .form-container, .followup-container {
          max-width: 850px;
          margin: 0 auto;
          background: white;
          border-radius: 28px;
          padding: 45px;
          box-shadow: 0 25px 45px rgba(0,0,0,0.08);
        }

        .form-container h2, .followup-container h2 {
          font-size: 28px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 12px;
          text-align: center;
        }

        .form-container h2 i, .followup-container h2 i {
          color: #2d7a4a;
          margin-right: 10px;
        }

        .form-subtitle {
          text-align: center;
          color: #64748b;
          margin-bottom: 35px;
        }

        .error-message {
          background: #fee2e2;
          color: #dc2626;
          padding: 12px 15px;
          border-radius: 12px;
          margin-bottom: 20px;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .stage-form {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-weight: 600;
          color: #1e293b;
          font-size: 14px;
        }

        .form-group label i {
          color: #2d7a4a;
          width: 20px;
          margin-right: 6px;
        }

        .form-group input, .form-group select, .form-group textarea {
          padding: 12px 15px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          font-size: 14px;
          transition: all 0.3s;
        }

        .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
          outline: none;
          border-color: #2d7a4a;
          box-shadow: 0 0 0 3px rgba(45,122,74,0.1);
        }

        .full-width {
          grid-column: span 2;
        }

        .file-name {
          font-size: 12px;
          color: #059669;
          margin-top: 5px;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .submit-btn {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          color: white;
          border: none;
          padding: 16px;
          border-radius: 14px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 15px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.15);
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .success-message {
          text-align: center;
        }

        .success-icon {
          font-size: 72px;
          color: #059669;
          margin-bottom: 20px;
        }

        .success-message h2 {
          color: #059669;
        }

        .candidature-id {
          background: #f1f5f9;
          padding: 25px;
          border-radius: 20px;
          margin: 30px 0;
        }

        .candidature-id span {
          display: block;
          font-size: 14px;
          color: #64748b;
          margin-bottom: 8px;
        }

        .candidature-id strong {
          font-size: 32px;
          color: #1a5c2e;
          letter-spacing: 3px;
          font-weight: 800;
        }

        .info-text {
          color: #64748b;
          font-size: 14px;
          margin-bottom: 30px;
        }

        .success-buttons {
          display: flex;
          gap: 18px;
          justify-content: center;
        }

        .btn-followup, .btn-new, .btn-back, .btn-new-candidature, .btn-back-search {
          padding: 12px 28px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .btn-followup, .btn-new-candidature {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          color: white;
          border: none;
        }

        .btn-new {
          background: transparent;
          border: 2px solid #2d7a4a;
          color: #2d7a4a;
        }

        .btn-back, .btn-back-search {
          background: #e2e8f0;
          border: none;
          color: #475569;
        }

        .btn-followup:hover, .btn-new:hover, .btn-back:hover, .btn-new-candidature:hover, .btn-back-search:hover {
          transform: translateY(-2px);
        }

        .followup-form {
          margin-bottom: 35px;
        }

        .info-box {
          background: #fef3c7;
          padding: 18px;
          border-radius: 16px;
          text-align: center;
          color: #d97706;
        }

        /* Styles pour les résultats de recherche */
        .results-container {
          width: 100%;
        }

        .results-header {
          margin-bottom: 25px;
          padding-bottom: 20px;
          border-bottom: 1px solid #e2e8f0;
        }

        .results-header h2 {
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 10px;
        }

        .results-header p {
          color: #64748b;
          margin-bottom: 15px;
        }

        .results-actions {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .candidatures-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .candidature-card {
          background: white;
          border-radius: 20px;
          padding: 20px;
          border-left: 4px solid;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          transition: all 0.3s;
        }

        .candidature-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        .candidature-card.status-warning { border-left-color: #d97706; }
        .candidature-card.status-success { border-left-color: #059669; }
        .candidature-card.status-danger { border-left-color: #dc2626; }
        .candidature-card.status-info { border-left-color: #2563eb; }

        .candidature-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 1px solid #e2e8f0;
          flex-wrap: wrap;
          gap: 10px;
        }

        .candidature-number {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: #1e293b;
        }

        .candidature-status {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
        }

        .candidature-details {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .detail-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          flex-wrap: wrap;
        }

        .detail-row i {
          width: 20px;
          color: #2d7a4a;
        }

        .detail-row strong {
          color: #1e293b;
          font-weight: 600;
        }

        .detail-row span {
          color: #64748b;
        }

        .candidature-comment {
          margin-top: 15px;
          padding-top: 10px;
          border-top: 1px dashed #e2e8f0;
          display: flex;
          gap: 10px;
        }

        .candidature-comment i {
          color: #f9a825;
        }

        .candidature-comment p {
          color: #64748b;
          font-size: 13px;
        }

        .no-results {
          text-align: center;
          padding: 50px;
          background: white;
          border-radius: 16px;
          color: #64748b;
        }

        .no-results i {
          font-size: 48px;
          color: #cbd5e1;
          margin-bottom: 15px;
        }

        .status-card {
          text-align: center;
          padding: 35px;
          border-radius: 24px;
        }

        .status-orange { background: #fffbeb; border: 1px solid #fcd34d; }
        .status-green { background: #f0fdf4; border: 1px solid #bbf7d0; }
        .status-red { background: #fef2f2; border: 1px solid #fecaca; }

        .status-icon {
          font-size: 72px;
          margin-bottom: 20px;
        }

        .status-message {
          font-size: 18px;
          margin: 20px 0;
          font-weight: 500;
        }

        .status-details {
          background: rgba(0,0,0,0.04);
          padding: 18px;
          border-radius: 16px;
          margin: 20px 0;
          text-align: left;
        }

        .status-details p {
          margin: 8px 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .faq-section {
          padding: 70px 0;
          background: white;
        }

        .faq-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 30px;
        }

        .faq-item {
          background: #f8fafc;
          padding: 28px;
          border-radius: 20px;
          transition: all 0.3s;
        }

        .faq-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 25px rgba(0,0,0,0.05);
        }

        .faq-item h3 {
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .faq-item h3 i {
          color: #2d7a4a;
        }

        .faq-item p {
          color: #64748b;
          line-height: 1.6;
        }

        .contact-section {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          color: white;
          padding: 55px 0;
        }

        .contact-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 35px;
        }

        .contact-text h2 {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .contact-text h2 i {
          margin-right: 10px;
        }

        .contact-info-stages {
          display: flex;
          gap: 35px;
          flex-wrap: wrap;
        }

        .contact-info-stages div {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 500;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }

        .fade-in-up {
          opacity: 0;
          transform: translateY(30px);
          animation: fadeInUp 0.6s forwards;
        }

        @media (max-width: 992px) {
          .hero-title { font-size: 48px; }
          .offres-grid { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 36px; }
          .hero-subtitle { font-size: 16px; }
          .form-row { grid-template-columns: 1fr; gap: 18px; }
          .full-width { grid-column: span 1; }
          .form-container, .followup-container { padding: 30px; margin: 0 15px; }
          .form-container h2 { font-size: 22px; }
          .offres-grid { grid-template-columns: 1fr; }
          .faq-grid { grid-template-columns: 1fr; }
          .contact-content { flex-direction: column; text-align: center; }
          .contact-info-stages { flex-direction: column; align-items: center; }
          .tabs-buttons { flex-direction: column; align-items: center; gap: 15px; }
          .success-buttons { flex-direction: column; align-items: center; }
          .candidature-header { flex-direction: column; align-items: flex-start; }
          .results-actions { flex-direction: column; }
          .btn-back-search, .btn-new-candidature { width: 100%; justify-content: center; }
        }

        @media (max-width: 480px) {
          .hero-title { font-size: 28px; }
          .offre-header { flex-direction: column; gap: 10px; text-align: center; }
          .offre-footer { flex-direction: column; gap: 15px; }
          .detail-row { flex-direction: column; align-items: flex-start; gap: 5px; }
        }
      `}</style>
    </div>
  );
}