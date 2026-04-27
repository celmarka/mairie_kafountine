import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function Galerie() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    categories: 0,
    annees: "2024-2025"
  });

  useEffect(() => {
    setIsVisible(true);
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setLoading(true);
    try {
      const response = await api.get("/galerie");
      const imagesData = response.data.data || [];
      setImages(imagesData);
      
      // Calculer les statistiques
      const categoriesSet = new Set(imagesData.map(img => img.categorie));
      setStats({
        total: imagesData.length,
        categories: categoriesSet.size,
        annees: "2024-2025"
      });
    } catch (error) {
      console.error("Erreur chargement galerie:", error);
    } finally {
      setLoading(false);
    }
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

  // Liste complète des catégories (identique à Actualités)
  const categories = [
    { id: "all", name: "Toutes", icon: "fas fa-th-large", color: "#475569" },
    { id: "evenements", name: "Événements", icon: "fas fa-calendar-star", color: "#d97706" },
    { id: "travaux", name: "Travaux", icon: "fas fa-hard-hat", color: "#2563eb" },
    { id: "citoyennete", name: "Citoyenneté", icon: "fas fa-handshake", color: "#059669" },
    { id: "politique", name: "Politique", icon: "fas fa-landmark", color: "#db2777" },
    { id: "formations", name: "Formations", icon: "fas fa-graduation-cap", color: "#7c3aed" },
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

  const filteredImages = activeCategory === "all" 
    ? images 
    : images.filter(img => img.categorie === activeCategory);

  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  const nextImage = () => {
    const currentIndex = filteredImages.findIndex(img => img._id === selectedImage._id);
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = filteredImages.findIndex(img => img._id === selectedImage._id);
    const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[prevIndex]);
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
    <div className="galerie-container">
      <div className="hero-galerie">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? 'animate-fade-in' : ''}`}>
            <i className="fas fa-camera-retro"></i> Galerie photo
          </h1>
          <p className={`hero-subtitle ${isVisible ? 'animate-slide-up' : ''}`}>
            Découvrez les moments forts de notre commune
          </p>
        </div>
        <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
        </svg>
      </div>

      <div className="stats-banner">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-images"></i></div>
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Photos</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-tags"></i></div>
              <div className="stat-number">{stats.categories}</div>
              <div className="stat-label">Catégories</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-calendar-alt"></i></div>
              <div className="stat-number">{stats.annees}</div>
              <div className="stat-label">Années couvertes</div>
            </div>
          </div>
        </div>
      </div>

      <div className="categories-section">
        <div className="container">
          <div className="categories-buttons">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <i className={cat.icon} style={{ color: activeCategory === cat.id ? 'white' : cat.color }}></i>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="gallery-section">
        <div className="container">
          {filteredImages.length === 0 ? (
            <div className="empty-gallery">
              <div className="empty-icon"><i className="fas fa-camera"></i></div>
              <h3>Aucune photo dans cette catégorie</h3>
              <p>Revenez bientôt pour découvrir nos nouvelles images</p>
            </div>
          ) : (
            <div className="gallery-grid">
              {filteredImages.map((image, index) => (
                <div 
                  key={image._id} 
                  className={`gallery-card ${isVisible ? 'fade-in-up' : ''}`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => openLightbox(image)}
                >
                  <div className="gallery-image">
                    <img 
                      src={image.image ? `http://localhost:5000${image.image}` : "https://via.placeholder.com/400x300?text=Image"} 
                      alt={image.titre} 
                      loading="lazy" 
                    />
                    <div className="gallery-overlay">
                      <span className="view-icon"><i className="fas fa-search-plus"></i></span>
                    </div>
                  </div>
                  <div className="gallery-info">
                    <h3>{image.titre}</h3>
                    <p>{image.description}</p>
                    <span className="gallery-date"><i className="far fa-calendar-alt"></i> {formatDate(image.datePrise)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedImage && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}><i className="fas fa-times"></i></button>
            <button className="lightbox-prev" onClick={prevImage}><i className="fas fa-chevron-left"></i></button>
            <div className="lightbox-image-container">
              <img 
                src={selectedImage.image ? `http://localhost:5000${selectedImage.image}` : "https://via.placeholder.com/800x600?text=Image"} 
                alt={selectedImage.titre} 
              />
              <div className="lightbox-caption">
                <h3>{selectedImage.titre}</h3>
                <p>{selectedImage.description}</p>
                <span><i className="far fa-calendar-alt"></i> {formatDate(selectedImage.datePrise)}</span>
              </div>
            </div>
            <button className="lightbox-next" onClick={nextImage}><i className="fas fa-chevron-right"></i></button>
          </div>
        </div>
      )}

      <div className="share-section">
        <div className="container">
          <div className="share-content">
            <div className="share-text">
              <h2><i className="fas fa-share-alt"></i> Partagez vos moments</h2>
              <p>Vous avez des photos des événements de la commune ? Envoyez-les nous !</p>
            </div>
            <button className="share-btn" onClick={() => window.location.href = "/contact"}>
              <i className="fas fa-envelope"></i> Envoyer vos photos
            </button>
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

        .hero-galerie {
          position: relative;
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a, #3e8e5e);
          color: white;
          overflow: hidden;
          padding: 80px 20px 100px;
          text-align: center;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: url('https://images.unsplash.com/photo-1554048612-b6a482bc67f6?w=1920') center/cover;
          opacity: 0.1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .hero-title {
          font-size: 56px;
          font-weight: 800;
          margin-bottom: 15px;
          letter-spacing: -1px;
        }

        .hero-title i {
          margin-right: 10px;
        }

        .hero-subtitle {
          font-size: 30px;
          font-weigth:bold;
          max-width: 500px;
          margin: 0 auto;
          color:orange;
          opacity: 0.9;
        }

        .hero-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
        }

        .stats-banner {
          background: linear-gradient(135deg, #0f172a, #1e293b);
          padding: 45px 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 35px;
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
          font-size: 42px;
          color: #f9a825;
          margin-bottom: 15px;
        }

        .stat-number {
          font-size: 42px;
          font-weight: 800;
          background: linear-gradient(135deg, #fcd34d, #fbbf24);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 14px;
          font-weight: 500;
          color: #cbd5e1;
        }

        .categories-section {
          background: #f8fafc;
          padding: 35px 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .categories-buttons {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .category-btn i[class*="fa-school"] {
         /* Pas de style supplémentaire nécessaire, la couleur est gérée inline */
        }
        .category-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 50px;
          font-size: 13px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          transition: all 0.3s;
        }

        .category-btn i {
          font-size: 14px;
        }

        .category-btn:hover {
          border-color: #2d7a4a;
          color: #2d7a4a;
          transform: translateY(-2px);
        }

        .category-btn.active {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          border-color: transparent;
          color: white;
        }

        .category-btn.active i {
          color: white !important;
        }

        .gallery-section {
          padding: 70px 0;
          background: #f1f5f9;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 30px;
        }

        .gallery-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 15px 30px rgba(0,0,0,0.08);
          transition: all 0.4s;
          cursor: pointer;
          opacity: 0;
          transform: translateY(30px);
        }

        .gallery-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 45px rgba(0,0,0,0.15);
        }

        .gallery-card.fade-in-up {
          animation: fadeInUp 0.6s forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .gallery-image {
          position: relative;
          height: 250px;
          overflow: hidden;
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
        }

        .gallery-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s;
        }

        .gallery-card:hover .gallery-image img {
          transform: scale(1.08);
        }

        .gallery-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .gallery-card:hover .gallery-overlay {
          opacity: 1;
        }

        .view-icon {
          background: white;
          width: 55px;
          height: 55px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          color: #2d7a4a;
          transition: transform 0.3s;
        }

        .gallery-card:hover .view-icon {
          transform: scale(1.1);
        }

        .gallery-info {
          padding: 20px;
        }

        .gallery-info h3 {
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .gallery-info p {
          font-size: 13px;
          color: #64748b;
          margin-bottom: 10px;
          line-height: 1.5;
        }

        .gallery-date {
          font-size: 12px;
          color: #94a3b8;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .empty-gallery {
          text-align: center;
          padding: 80px 20px;
        }

        .empty-icon {
          font-size: 72px;
          color: #2d7a4a;
          margin-bottom: 20px;
        }

        .empty-gallery h3 {
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 10px;
        }

        .empty-gallery p {
          color: #64748b;
        }

        .lightbox-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.95);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lightbox-content {
          position: relative;
          max-width: 90vw;
          max-height: 90vh;
        }

        .lightbox-close {
          position: absolute;
          top: -50px;
          right: 0;
          background: white;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          font-size: 20px;
          cursor: pointer;
          z-index: 10;
          transition: all 0.3s;
        }

        .lightbox-close:hover {
          transform: scale(1.1);
        }

        .lightbox-prev, .lightbox-next {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255,255,255,0.2);
          border: none;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          font-size: 24px;
          color: white;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lightbox-prev:hover, .lightbox-next:hover {
          background: rgba(255,255,255,0.4);
        }

        .lightbox-prev {
          left: -70px;
        }

        .lightbox-next {
          right: -70px;
        }

        .lightbox-image-container {
          max-height: 80vh;
          overflow: hidden;
        }

        .lightbox-image-container img {
          max-width: 100%;
          max-height: 70vh;
          object-fit: contain;
          border-radius: 12px;
        }

        .lightbox-caption {
          background: rgba(0,0,0,0.7);
          padding: 18px 25px;
          border-radius: 12px;
          margin-top: 15px;
          color: white;
          text-align: center;
        }

        .lightbox-caption h3 {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .lightbox-caption p {
          font-size: 14px;
          opacity: 0.8;
          margin-bottom: 8px;
        }

        .lightbox-caption span {
          font-size: 12px;
          opacity: 0.6;
        }

        .share-section {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          padding: 55px 0;
        }

        .share-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 30px;
        }

        .share-text h2 {
          font-size: 28px;
          font-weight: 700;
          color: white;
          margin-bottom: 10px;
        }

        .share-text h2 i {
          margin-right: 10px;
        }

        .share-text p {
          color: rgba(255,255,255,0.8);
        }

        .share-btn {
          background: #f9a825;
          border: none;
          padding: 15px 38px;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 700;
          color: #1a1a2e;
          cursor: pointer;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .share-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.2);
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
          .hero-title { font-size: 44px; }
          .gallery-grid { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
          .category-btn { padding: 8px 16px; font-size: 12px; }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 36px; }
          .hero-subtitle { font-size: 16px; }
          .gallery-grid { grid-template-columns: 1fr; }
          .categories-buttons { gap: 8px; }
          .category-btn { padding: 6px 14px; font-size: 11px; }
          .category-btn i { font-size: 11px; }
          .lightbox-prev { left: -45px; width: 40px; height: 40px; font-size: 20px; }
          .lightbox-next { right: -45px; width: 40px; height: 40px; font-size: 20px; }
          .share-content { flex-direction: column; text-align: center; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
          .lightbox-caption h3 { font-size: 18px; }
        }

        @media (max-width: 480px) {
          .hero-title { font-size: 28px; }
          .stats-grid { grid-template-columns: 1fr; }
          .lightbox-prev { left: -35px; width: 35px; height: 35px; font-size: 18px; }
          .lightbox-next { right: -35px; width: 35px; height: 35px; font-size: 18px; }
          .category-btn { padding: 5px 12px; font-size: 10px; }
        }
      `}</style>
    </div>
  );
}