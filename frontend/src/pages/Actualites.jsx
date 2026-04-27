import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function Actualites() {
  const [filter, setFilter] = useState("all");
  const [isVisible, setIsVisible] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  useEffect(() => {
    setIsVisible(true);
    fetchActualites();
  }, []);

  const fetchActualites = async () => {
    setLoading(true);
    try {
      const response = await api.get("/actualites");
      const actualitesData = response.data.data || [];
      setNews(actualitesData);
    } catch (error) {
      console.error("Erreur chargement actualités:", error);
    } finally {
      setLoading(false);
    }
  };

  // Inscription à la newsletter
  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    
    setNewsletterLoading(true);
    setNewsletterError("");
    
    try {
      await api.post("/newsletter/subscribe", { email: newsletterEmail });
      setNewsletterSubmitted(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSubmitted(false), 3000);
    } catch (err) {
      setNewsletterError(err.response?.data?.message || "Erreur lors de l'inscription");
    } finally {
      setNewsletterLoading(false);
    }
  };

  // Liste complète des catégories avec leurs icônes
  const categoriesList = [
    { id: "all", name: "Toutes", icon: "fas fa-newspaper", color: "#475569" },
    { id: "evenement", name: "Événements", icon: "fas fa-calendar-star", color: "#d97706" },
    { id: "travaux", name: "Travaux", icon: "fas fa-hard-hat", color: "#2563eb" },
    { id: "citoyennete", name: "Citoyenneté", icon: "fas fa-handshake", color: "#059669" },
    { id: "politique", name: "Politique", icon: "fas fa-landmark", color: "#db2777" },
    { id: "formation", name: "Formation", icon: "fas fa-graduation-cap", color: "#7c3aed" },
    { id: "education", name: "Éducation", icon: "fas fa-school", color: "#f97316" },
    { id: "agriculture", name: "Agriculture", icon: "fas fa-tractor", color: "#ea580c" },
    { id: "peche", name: "Pêche", icon: "fas fa-fish", color: "#0ea5e9" },
    { id: "culture", name: "Culture", icon: "fas fa-music", color: "#9333ea" },
    { id: "sport", name: "Sport", icon: "fas fa-futbol", color: "#059669" },
    { id: "economie", name: "Économie", icon: "fas fa-chart-line", color: "#0891b2" },
    { id: "sante", name: "Santé", icon: "fas fa-hospital-user", color: "#dc2626" },
    { id: "environnement", name: "Environnement", icon: "fas fa-leaf", color: "#16a34a" },
    { id: "social", name: "Social", icon: "fas fa-heart", color: "#e11d48" }
  ];

  const getCategoryLabel = (category) => {
    const labels = {
      evenement: "Événement",
      travaux: "Travaux",
      citoyennete: "Citoyenneté",
      politique: "Politique",
      formation: "Formation",
      education: "Éducation",
      agriculture: "Agriculture",
      peche: "Pêche",
      culture: "Culture",
      sport: "Sport",
      economie: "Économie",
      sante: "Santé",
      environnement: "Environnement",
      social: "Social"
    };
    return labels[category] || category;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      evenement: "fas fa-calendar-star",
      travaux: "fas fa-hard-hat",
      citoyennete: "fas fa-handshake",
      politique: "fas fa-landmark",
      formation: "fas fa-graduation-cap",
      education: "fas fa-school",
      agriculture: "fas fa-tractor",
      peche: "fas fa-fish",
      culture: "fas fa-music",
      sport: "fas fa-futbol",
      economie: "fas fa-chart-line",
      sante: "fas fa-hospital-user",
      environnement: "fas fa-leaf",
      social: "fas fa-heart"
    };
    return icons[category] || "fas fa-newspaper";
  };

  const getCategoryClass = (category) => {
    const classes = {
      evenement: "category-event",
      travaux: "category-travaux",
      citoyennete: "category-citoyen",
      politique: "category-politique",
      formation: "category-formation",
      education: "category-education",
      agriculture: "category-agriculture",
      peche: "category-peche",
      culture: "category-culture",
      sport: "category-sport",
      economie: "category-economie",
      sante: "category-sante",
      environnement: "category-environnement",
      social: "category-social"
    };
    return classes[category] || "category-default";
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

  // Fonction pour extraire l'ID d'une vidéo YouTube
  const getYoutubeThumbnail = (url) => {
    if (!url) return null;
    const regExp = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
    const match = url.match(regExp);
    if (match && match[1]) {
      return `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`;
    }
    return null;
  };

  const filteredNews = filter === 'all' 
    ? news 
    : news.filter(n => {
        const catLower = (n.categorie || "").toLowerCase();
        return catLower === filter;
      });

  const openModal = async (item) => {
    setSelectedNews(item);
    document.body.style.overflow = 'hidden';
    
    try {
      const response = await api.get(`/actualites/${item._id}`);
      const updatedNews = response.data.data;
      
      setNews(prevNews => 
        prevNews.map(n => 
          n._id === item._id ? { ...n, vues: updatedNews.vues } : n
        )
      );
      
      setSelectedNews(prev => ({ ...prev, vues: updatedNews.vues }));
    } catch (error) {
      console.error("Erreur lors de l'incrémentation des vues:", error);
    }
  };

  const closeModal = () => {
    setSelectedNews(null);
    document.body.style.overflow = 'auto';
  };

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
    <div className="actualites-container">
      <div className="hero-actualites">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? 'animate-fade-in' : ''}`}>Actualités</h1>
          <p className={`hero-subtitle ${isVisible ? 'animate-slide-up' : ''}`}>
            Restez informés des dernières nouvelles de la commune
          </p>
        </div>
        <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
        </svg>
      </div>

      <div className="filtres-section">
        <div className="container">
          <div className="filtres-buttons">
            {categoriesList.map(cat => (
              <button
                key={cat.id}
                className={`filtre-btn ${filter === cat.id ? 'active' : ''}`}
                onClick={() => setFilter(cat.id)}
              >
                <i className={cat.icon} style={{ color: filter === cat.id ? 'white' : cat.color }}></i>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="actualites-section">
        <div className="container">
          {filteredNews.length === 0 ? (
            <div className="no-actualites">
              <i className="fas fa-newspaper"></i>
              <p>Aucune actualité trouvée dans cette catégorie</p>
            </div>
          ) : (
            <div className="actualites-grid">
              {filteredNews.map((item, index) => {
                // Déterminer l'image à afficher (vignette YouTube ou image uploadée)
                let displayImage = null;
                if (item.typeMedia === 'video' && item.videoUrl) {
                  displayImage = getYoutubeThumbnail(item.videoUrl);
                } else if (item.image) {
                  displayImage = `http://localhost:5000${item.image}`;
                }
                
                return (
                  <div 
                    key={item._id} 
                    className={`news-card ${isVisible ? 'fade-in-up' : ''}`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => openModal(item)}
                  >
                    <div className="news-image">
                      {displayImage ? (
                        <img src={displayImage} alt={item.titre} />
                      ) : (
                        <div className="no-image">
                          <i className="fas fa-newspaper"></i>
                        </div>
                      )}
                      {item.typeMedia === 'video' && (
                        <div className="video-overlay">
                          <i className="fas fa-play-circle"></i>
                        </div>
                      )}
                      <span className={`news-category ${getCategoryClass(item.categorie)}`}>
                        <i className={getCategoryIcon(item.categorie)} style={{ marginRight: '6px', fontSize: '10px' }}></i>
                        {getCategoryLabel(item.categorie)}
                      </span>
                    </div>
                    <div className="news-content">
                      <div className="news-meta">
                        <span className="news-date"><i className="far fa-calendar-alt"></i> {formatDate(item.date)}</span>
                        <span className="news-views"><i className="far fa-eye"></i> {item.vues || 0}</span>
                      </div>
                      <h3>{item.titre}</h3>
                      <p>{item.contenu?.substring(0, 120)}...</p>
                      <div className="news-footer">
                        <span className="news-author"><i className="far fa-user"></i> {item.auteur || "Service Communication"}</span>
                        <span className="read-more">Lire la suite <i className="fas fa-arrow-right"></i></span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2><i className="fas fa-envelope"></i> Restez informés</h2>
            <p>Inscrivez-vous à notre newsletter pour recevoir les dernières actualités</p>
            
            {newsletterError && (
              <div className="newsletter-error">
                <i className="fas fa-exclamation-circle"></i> {newsletterError}
              </div>
            )}
            {newsletterSubmitted && (
              <div className="newsletter-success">
                <i className="fas fa-check-circle"></i> Merci pour votre inscription !
              </div>
            )}
            
            <form onSubmit={handleNewsletter} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Votre adresse email" 
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                disabled={newsletterLoading}
              />
              <button type="submit" disabled={newsletterLoading}>
                {newsletterLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-paper-plane"></i>}
                S'abonner
              </button>
            </form>
          </div>
        </div>
      </div>

      {selectedNews && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            {selectedNews.typeMedia === 'video' && selectedNews.videoUrl ? (
              <div className="modal-video">
                <iframe 
                  src={selectedNews.videoUrl.replace("watch?v=", "embed/")} 
                  title={selectedNews.titre}
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <img 
                src={selectedNews.image ? `http://localhost:5000${selectedNews.image}` : "https://via.placeholder.com/800x400?text=Actualité"} 
                alt={selectedNews.titre} 
              />
            )}
            <div className="modal-body">
              <div className="modal-meta">
                <span className="modal-date"><i className="far fa-calendar-alt"></i> {formatDate(selectedNews.date)}</span>
                <span className={`modal-category ${getCategoryClass(selectedNews.categorie)}`}>
                  <i className={getCategoryIcon(selectedNews.categorie)} style={{ marginRight: '6px' }}></i>
                  {getCategoryLabel(selectedNews.categorie)}
                </span>
                <span className="modal-views">
                  <i className="far fa-eye"></i> {selectedNews.vues || 0} vues
                </span>
              </div>
              <h2>{selectedNews.titre}</h2>
              <p className="modal-author"><i className="far fa-user"></i> {selectedNews.auteur || "Service Communication"}</p>
              <p className="modal-content-text">{selectedNews.contenu}</p>
            </div>
          </div>
        </div>
      )}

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

        .hero-actualites {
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
          background: url('https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1920') center/cover;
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
          font-weight: bold;
          max-width: 600px;
          margin: 0 auto;
          opacity: 0.9;
          color:orange;
          // font-weight: 400;
        }

        .hero-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
        }

        .filtres-section {
          background: #f8fafc;
          padding: 35px 0;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .filtres-buttons {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .filtre-btn {
          padding: 10px 20px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 50px;
          font-size: 13px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .filtre-btn i {
          font-size: 13px;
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

        .filtre-btn.active i {
          color: white !important;
        }

        .actualites-section {
          padding: 70px 0;
          background: #f1f5f9;
          min-height: 500px;
        }

        .actualites-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
          gap: 35px;
        }

        .news-card {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0,0,0,0.08);
          transition: all 0.4s ease;
          cursor: pointer;
          opacity: 0;
          transform: translateY(30px);
        }

        .news-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 25px 45px rgba(0,0,0,0.15);
        }

        .news-card.fade-in-up {
          animation: fadeInUp 0.6s forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .news-image {
          position: relative;
          height: 230px;
          overflow: hidden;
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
        }

        .news-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .news-card:hover .news-image img {
          transform: scale(1.08);
        }

        .video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .news-card:hover .video-overlay {
          opacity: 1;
        }

        .video-overlay i {
          font-size: 48px;
          color: white;
          text-shadow: 0 2px 5px rgba(0,0,0,0.3);
        }

        .news-category {
          position: absolute;
          top: 15px;
          left: 15px;
          padding: 6px 16px;
          border-radius: 25px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
          backdrop-filter: blur(5px);
          z-index: 2;
          display: flex;
          align-items: center;
        }

        .category-event { background: #fef3c7; color: #d97706; }
        .category-travaux { background: #dbeafe; color: #2563eb; }
        .category-citoyen { background: #d1fae5; color: #059669; }
        .category-politique { background: #fce7f3; color: #db2777; }
        .category-formation { background: #ede9fe; color: #7c3aed; }
        .category-agriculture { background: #fed7aa; color: #ea580c; }
        .category-peche { background: #e0f2fe; color: #0ea5e9; }
        .category-culture { background: #f3e8ff; color: #9333ea; }
        .category-sport { background: #d1fae5; color: #059669; }
        .category-economie { background: #cffafe; color: #0891b2; }
        .category-sante { background: #fee2e2; color: #dc2626; }
        .category-environnement { background: #dcfce7; color: #16a34a; }
        .category-social { background: #ffe4e6; color: #e11d48; }
        .category-default { background: #e2e8f0; color: #475569; }
        .category-education { background: #fff7ed; color: #f97316; }

        .news-content {
          padding: 25px;
        }

        .news-meta {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-size: 13px;
          color: #94a3b8;
        }

        .news-meta i {
          margin-right: 6px;
        }

        .news-content h3 {
          font-size: 20px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 12px;
          line-height: 1.4;
        }

        .news-content p {
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 20px;
          font-size: 14px;
        }

        .news-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 15px;
          border-top: 1px solid #e2e8f0;
        }

        .news-author {
          font-size: 12px;
          color: #94a3b8;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .read-more {
          font-size: 13px;
          color: #2d7a4a;
          font-weight: 600;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .read-more:hover {
          transform: translateX(5px);
        }

        .newsletter-section {
          background: linear-gradient(135deg, #0f172a, #1e293b);
          padding: 70px 0;
          text-align: center;
        }

        .newsletter-content h2 {
          font-size: 32px;
          font-weight: 700;
          color: white;
          margin-bottom: 15px;
        }

        .newsletter-content h2 i {
          color: #f9a825;
          margin-right: 10px;
        }

        .newsletter-content p {
          color: #94a3b8;
          margin-bottom: 30px;
        }

        .newsletter-form {
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .newsletter-form input {
          padding: 14px 24px;
          width: 320px;
          border: none;
          border-radius: 50px;
          font-size: 15px;
          background: white;
        }

        .newsletter-form button {
          padding: 14px 32px;
          background: linear-gradient(135deg, #2d7a4a, #1a5c2e);
          border: none;
          border-radius: 50px;
          color: white;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .newsletter-form button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
        }

        .no-actualites {
          text-align: center;
          padding: 80px 20px;
          background: white;
          border-radius: 24px;
        }

        .no-actualites i {
          font-size: 64px;
          color: #cbd5e1;
          margin-bottom: 20px;
        }

        .no-actualites p {
          color: #64748b;
          font-size: 16px;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.9);
          backdrop-filter: blur(8px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          overflow-y: auto;
        }

        .modal-content {
          background: white;
          max-width: 750px;
          width: 100%;
          border-radius: 28px;
          overflow: hidden;
          animation: modalFadeIn 0.4s ease;
          box-shadow: 0 30px 50px rgba(0,0,0,0.3);
        }

        @keyframes modalFadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: white;
          border: none;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          font-size: 20px;
          cursor: pointer;
          z-index: 10;
          transition: all 0.3s;
        }

        .modal-close:hover {
          transform: scale(1.1);
          background: #f1f5f9;
        }

        .modal-content img, .modal-video {
          width: 100%;
          height: 320px;
          object-fit: cover;
        }

        .modal-video iframe {
          width: 100%;
          height: 100%;
        }

        .modal-body {
          padding: 35px;
        }

        .modal-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 10px;
        }

        .modal-date {
          font-size: 13px;
          color: #64748b;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .modal-category {
          padding: 5px 14px;
          border-radius: 25px;
          font-size: 11px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
        }

        .modal-views {
          font-size: 13px;
          color: #64748b;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .modal-body h2 {
          font-size: 28px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 15px;
          line-height: 1.3;
        }

        .modal-author {
          color: #94a3b8;
          margin-bottom: 25px;
          padding-bottom: 20px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .modal-content-text {
          color: #475569;
          line-height: 1.8;
          font-size: 15px;
        }

        .newsletter-error {
          margin-top: 15px;
          color: #dc2626;
          font-weight: 500;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .newsletter-success {
          margin-top: 15px;
          color: #059669;
          font-weight: 500;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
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

        @media (max-width: 992px) {
          .hero-title { font-size: 48px; }
          .actualites-grid { grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); }
          .filtre-btn { padding: 8px 16px; font-size: 12px; }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 36px; }
          .hero-subtitle { font-size: 16px; }
          .actualites-grid { grid-template-columns: 1fr; }
          .filtres-buttons { gap: 8px; }
          .filtre-btn { padding: 6px 14px; font-size: 11px; }
          .filtre-btn i { font-size: 11px; }
          .newsletter-form input { width: 100%; max-width: 300px; }
          .modal-body h2 { font-size: 22px; }
          .modal-content img, .modal-video { height: 200px; }
          .modal-body { padding: 25px; }
          .modal-meta { flex-direction: column; align-items: flex-start; }
        }

        @media (max-width: 480px) {
          .hero-title { font-size: 28px; }
          .news-meta { flex-direction: column; gap: 8px; }
          .filtre-btn { padding: 5px 12px; font-size: 10px; }
        }
      `}</style>
    </div>
  );
}