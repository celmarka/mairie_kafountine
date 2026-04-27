import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function Projets() {
  const [filter, setFilter] = useState("all");
  const [isVisible, setIsVisible] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    projetsRealises: 0,
    projetsEnCours: 0,
    projetsAVenir: 0,
    investissementTotal: 0
  });

  useEffect(() => {
    setIsVisible(true);
    fetchProjets();
  }, []);

  const fetchProjets = async () => {
    setLoading(true);
    try {
      const response = await api.get("/projets");
      const projetsData = response.data.data || [];
      setProjects(projetsData);
      
      // Calculer les statistiques
      const realises = projetsData.filter(p => p.statut === "termine").length;
      const enCours = projetsData.filter(p => p.statut === "en_cours").length;
      const aVenir = projetsData.filter(p => p.statut === "a_venir").length;
      const totalBudget = projetsData.reduce((acc, p) => acc + (parseInt(p.budget) || 0), 0);
      
      setStats({
        projetsRealises: realises,
        projetsEnCours: enCours,
        projetsAVenir: aVenir,
        investissementTotal: totalBudget
      });
    } catch (error) {
      console.error("Erreur chargement projets:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'en_cours': return 'En cours';
      case 'termine': return 'Terminé';
      case 'a_venir': return 'À venir';
      default: return status;
    }
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'en_cours': return 'status-en-cours';
      case 'termine': return 'status-termine';
      case 'a_venir': return 'status-a-venir';
      default: return '';
    }
  };

  const formatBudget = (budget) => {
    if (!budget) return "0 FCFA";
    return new Intl.NumberFormat('fr-FR').format(budget) + " FCFA";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' });
  };

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.statut === filter);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <style>{`
          .loading-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #f1f5f9;
          }
          .loading-spinner {
            width: 50px;
            height: 50px;
            border: 3px solid #e2e8f0;
            border-top-color: #1a5c2e;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="projets-container">
      {/* HERO SECTION */}
      <div className="hero-projets">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? 'animate-fade-in' : ''}`}>Nos Projets</h1>
          <p className={`hero-subtitle ${isVisible ? 'animate-slide-up' : ''}`}>
            Découvrez les projets qui façonnent l'avenir de Kafountine
          </p>
        </div>
        <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
        </svg>
      </div>

      {/* FILTRES */}
      <div className="filtres-section">
        <div className="container">
          <div className="filtres-buttons">
            <button 
              className={`filtre-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              <i className="fas fa-th-large"></i> Tous les projets
            </button>
            <button 
              className={`filtre-btn ${filter === 'en_cours' ? 'active' : ''}`}
              onClick={() => setFilter('en_cours')}
            >
              <i className="fas fa-chart-line"></i> En cours
            </button>
            <button 
              className={`filtre-btn ${filter === 'termine' ? 'active' : ''}`}
              onClick={() => setFilter('termine')}
            >
              <i className="fas fa-check-circle"></i> Terminés
            </button>
            <button 
              className={`filtre-btn ${filter === 'a_venir' ? 'active' : ''}`}
              onClick={() => setFilter('a_venir')}
            >
              <i className="fas fa-calendar-alt"></i> À venir
            </button>
          </div>
        </div>
      </div>

      {/* PROJETS GRILLE */}
      <div className="projets-section">
        <div className="container">
          {filteredProjects.length === 0 ? (
            <div className="no-projets">
              <i className="fas fa-folder-open"></i>
              <p>Aucun projet trouvé dans cette catégorie</p>
            </div>
          ) : (
            <div className="projets-grid">
              {filteredProjects.map((project, index) => (
                <div 
                  key={project._id} 
                  className={`projet-card ${isVisible ? 'fade-in-up' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="projet-image">
                    {project.image ? (
                      <img src={`http://localhost:5000${project.image}`} alt={project.titre} />
                    ) : (
                      <div className="no-image">
                        <i className="fas fa-hard-hat"></i>
                      </div>
                    )}
                    <span className={`projet-status ${getStatusClass(project.statut)}`}>
                      {getStatusLabel(project.statut)}
                    </span>
                  </div>
                  <div className="projet-content">
                    <h3>{project.titre}</h3>
                    <p>{project.description}</p>
                    <div className="projet-details">
                      <div className="detail-item">
                        <i className="fas fa-map-marker-alt"></i>
                        <span>{project.localisation || "Non spécifiée"}</span>
                      </div>
                      <div className="detail-item">
                        <i className="fas fa-money-bill-wave"></i>
                        <span>{formatBudget(project.budget)}</span>
                      </div>
                      <div className="detail-item">
                        <i className="fas fa-calendar-range"></i>
                        <span>
                          {formatDate(project.dateDebut)} - {formatDate(project.dateFin)}
                        </span>
                      </div>
                    </div>
                    {(project.statut === 'en_cours' || project.avancement > 0) && (
                      <div className="progress-bar">
                        <div className="progress-label">
                          <i className="fas fa-tasks"></i> Progression
                        </div>
                        <div className="progress-track">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${project.avancement || 0}%` }}
                          >
                            <span>{project.avancement || 0}%</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* STATISTIQUES PROJETS */}
      <div className="stats-projets">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-hard-hat"></i></div>
              <div className="stat-number">{stats.projetsRealises}+</div>
              <div className="stat-label">Projets réalisés</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-spinner"></i></div>
              <div className="stat-number">{stats.projetsEnCours}</div>
              <div className="stat-label">Projets en cours</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-clock"></i></div>
              <div className="stat-number">{stats.projetsAVenir}</div>
              <div className="stat-label">Projets à venir</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-chart-simple"></i></div>
              <div className="stat-number">{Math.round(stats.investissementTotal / 1000000)}M+</div>
              <div className="stat-label">Investissement total (FCFA)</div>
            </div>
          </div>
        </div>
      </div>

      {/* STYLES CSS */}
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

        /* HERO */
        .hero-projets {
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
          background: url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920') center/cover;
          opacity: 0.15;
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
          font-size: 30px;
          max-width: 600px;
          font-weight: bold;
          margin: 0 auto;
          opacity: 0.9;
          // font-weight: 400;
          color:orange;
        }

        .hero-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
        }

        /* FILTRES */
        .filtres-section {
          background: #f8fafc;
          padding: 35px 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .filtres-buttons {
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .filtre-btn {
          padding: 12px 28px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .filtre-btn i {
          font-size: 14px;
        }

        .filtre-btn:hover {
          border-color: #2d7a4a;
          color: #2d7a4a;
          transform: translateY(-2px);
        }

        .filtre-btn.active {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          border-color: transparent;
          color: white;
        }

        /* PROJETS GRILLE */
        .projets-section {
          padding: 70px 0;
          background: #f1f5f9;
          min-height: 500px;
        }

        .projets-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
          gap: 35px;
        }

        .projet-card {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0,0,0,0.08);
          transition: all 0.4s ease;
          opacity: 0;
          transform: translateY(30px);
        }

        .projet-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 25px 45px rgba(0,0,0,0.15);
        }

        .projet-card.fade-in-up {
          animation: fadeInUp 0.6s forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .projet-image {
          position: relative;
          height: 230px;
          overflow: hidden;
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
        }

        .projet-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .projet-card:hover .projet-image img {
          transform: scale(1.08);
        }

        .no-image {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 64px;
          color: white;
        }

        .projet-status {
          position: absolute;
          top: 15px;
          right: 15px;
          padding: 6px 16px;
          border-radius: 25px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.5px;
          backdrop-filter: blur(5px);
        }

        .status-en-cours {
          background: #fef3c7;
          color: #d97706;
        }

        .status-termine {
          background: #d1fae5;
          color: #059669;
        }

        .status-a-venir {
          background: #dbeafe;
          color: #2563eb;
        }

        .projet-content {
          padding: 25px;
        }

        .projet-content h3 {
          font-size: 22px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 12px;
        }

        .projet-content p {
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 20px;
          font-size: 14px;
        }

        .projet-details {
          background: #f8fafc;
          border-radius: 16px;
          padding: 15px;
          margin-bottom: 20px;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          color: #475569;
          margin-bottom: 10px;
        }

        .detail-item:last-child {
          margin-bottom: 0;
        }

        .detail-item i {
          width: 18px;
          color: #2d7a4a;
          font-size: 14px;
        }

        /* PROGRESS BAR */
        .progress-bar {
          margin-top: 5px;
        }

        .progress-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .progress-label i {
          color: #2d7a4a;
        }

        .progress-track {
          background: #e2e8f0;
          border-radius: 12px;
          height: 28px;
          overflow: hidden;
        }

        .progress-fill {
          background: linear-gradient(90deg, #1a5c2e, #2d7a4a);
          height: 100%;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding-right: 12px;
          color: white;
          font-size: 12px;
          font-weight: 700;
        }

        /* STATISTIQUES */
        .stats-projets {
          background: linear-gradient(135deg, #0f172a, #1e293b);
          padding: 70px 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 40px;
          text-align: center;
        }

        .stat-item {
          padding: 20px;
          border-radius: 20px;
          transition: all 0.3s;
        }

        .stat-item:hover {
          background: rgba(255,255,255,0.05);
          transform: translateY(-5px);
        }

        .stat-icon {
          font-size: 48px;
          color: #f9a825;
          margin-bottom: 15px;
        }

        .stat-number {
          font-size: 42px;
          font-weight: 800;
          background: linear-gradient(135deg, #f9a825, #fbbf24);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 15px;
          font-weight: 500;
          color: #cbd5e1;
        }

        .no-projets {
          text-align: center;
          padding: 80px 20px;
          background: white;
          border-radius: 24px;
        }

        .no-projets i {
          font-size: 64px;
          color: #cbd5e1;
          margin-bottom: 20px;
        }

        .no-projets p {
          color: #64748b;
          font-size: 16px;
        }

        /* ANIMATIONS */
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

        /* RESPONSIVE */
        @media (max-width: 992px) {
          .hero-title { font-size: 48px; }
          .projets-grid { grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 36px; }
          .hero-subtitle { font-size: 16px; }
          .projets-grid { grid-template-columns: 1fr; }
          .filtres-buttons { gap: 10px; }
          .filtre-btn { padding: 8px 18px; font-size: 12px; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
          .stat-number { font-size: 32px; }
          .stat-icon { font-size: 36px; }
        }

        @media (max-width: 480px) {
          .hero-title { font-size: 28px; }
          .stats-grid { grid-template-columns: 1fr; }
          .filtre-btn i { display: none; }
        }
      `}</style>
    </div>
  );
}