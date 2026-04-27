import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    demandes: "5000+",
    delai: "24h",
    satisfaction: "4.8/5"
  });

  useEffect(() => {
    setIsVisible(true);
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await api.get("/services");
      const servicesData = response.data.data || [];
      setServices(servicesData);
      
      // Calculer les statistiques
      setStats({
        total: servicesData.length,
        demandes: "5000+",
        delai: "24h",
        satisfaction: "4.8/5"
      });
    } catch (error) {
      console.error("Erreur chargement services:", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: "all", name: "Tous les services", icon: "fas fa-th-large" },
    { id: "etat_civil", name: "État civil", icon: "fas fa-file-alt" },
    { id: "urbanisme", name: "Urbanisme", icon: "fas fa-city" },
    { id: "economie", name: "Économie", icon: "fas fa-chart-line" },
    { id: "citoyennete", name: "Citoyenneté", icon: "fas fa-handshake" },
    { id: "taxe_communale", name: "Taxes communales", icon: "fas fa-receipt" }
  ];

  const filteredServices = activeCategory === "all" 
    ? services 
    : services.filter(s => s.categorie === activeCategory);

  const openModal = (service) => {
    setSelectedService(service);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedService(null);
    document.body.style.overflow = 'auto';
  };

  const formatPrice = (price) => {
    if (!price) return "Gratuit";
    if (price === "Variable selon surface") return price;
    return price + " FCFA";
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
    <div className="services-container">
      {/* HERO SECTION */}
      <div className="hero-services">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? 'animate-fade-in' : ''}`}>Services administratifs</h1>
          <p className={`hero-subtitle ${isVisible ? 'animate-slide-up' : ''}`}>
            Toutes vos démarches simplifiées
          </p>
        </div>
        <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
        </svg>
      </div>

      {/* STATS BANNER */}
      <div className="stats-banner">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-concierge-bell"></i></div>
              <div className="stat-number">{stats.total}+</div>
              <div className="stat-label">Services disponibles</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-file-alt"></i></div>
              <div className="stat-number">{stats.demandes}</div>
              <div className="stat-label">Demandes traitées/mois</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-clock"></i></div>
              <div className="stat-number">{stats.delai}</div>
              <div className="stat-label">Délai moyen</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-star"></i></div>
              <div className="stat-number">{stats.satisfaction}</div>
              <div className="stat-label">Satisfaction usagers</div>
            </div>
          </div>
        </div>
      </div>

      {/* CATÉGORIES */}
      <div className="categories-section">
        <div className="container">
          <div className="categories-buttons">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <i className={cat.icon}></i>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES GRILLE */}
      <div className="services-section">
        <div className="container">
          {filteredServices.length === 0 ? (
            <div className="no-services">
              <i className="fas fa-folder-open"></i>
              <p>Aucun service trouvé dans cette catégorie</p>
            </div>
          ) : (
            <div className="services-grid">
              {filteredServices.map((service, index) => (
                <div 
                  key={service._id} 
                  className={`service-card ${isVisible ? 'fade-in-up' : ''}`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => openModal(service)}
                >
                  <div className="service-icon">
                    <i className={service.icon || "fas fa-file-alt"}></i>
                  </div>
                  <h3>{service.nom || service.titre}</h3>
                  <p>{service.description}</p>
                  <div className="service-footer">
                    <span className="service-price"><i className="fas fa-tag"></i> {formatPrice(service.prix)}</span>
                    <span className="service-delay"><i className="fas fa-hourglass-half"></i> {service.dureeTraitement || "3-5 jours"}</span>
                  </div>
                  <span className="service-link">En savoir plus <i className="fas fa-arrow-right"></i></span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* BANDEAU HORAIRES */}
      <div className="horaires-section">
        <div className="container">
          <div className="horaires-content">
            <div className="horaires-text">
              <h2><i className="fas fa-clock"></i> Accueil du public</h2>
              <p>Nos guichets sont ouverts pour vous servir dans les meilleures conditions</p>
            </div>
            <div className="horaires-list">
              <div className="horaire-item">
                <span><i className="fas fa-calendar-week"></i> Lundi - Jeudi</span>
                <span className="heure">8h00 - 16h00</span>
              </div>
              <div className="horaire-item">
                <span><i className="fas fa-calendar-day"></i> Vendredi</span>
                <span className="heure">8h00 - 13h00</span>
              </div>
              <div className="horaire-item">
                <span><i className="fas fa-calendar-times"></i> Samedi - Dimanche</span>
                <span className="heure">Fermé</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL DÉTAIL SERVICE */}
      {selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <div className="modal-header">
              <div className="modal-icon">
                <i className={selectedService.icon || "fas fa-file-alt"}></i>
              </div>
              <h2>{selectedService.nom || selectedService.titre}</h2>
            </div>
            <div className="modal-body">
              <p className="modal-description">{selectedService.description || selectedService.fullDescription}</p>
              
              <div className="modal-info">
                <div className="info-card">
                  <i className="fas fa-money-bill-wave"></i>
                  <span>Tarif</span>
                  <strong>{formatPrice(selectedService.prix)}</strong>
                </div>
                <div className="info-card">
                  <i className="fas fa-hourglass-half"></i>
                  <span>Délai</span>
                  <strong>{selectedService.dureeTraitement || selectedService.delay || "3-5 jours"}</strong>
                </div>
              </div>

              <div className="modal-section">
                <h3><i className="fas fa-file-alt"></i> Documents requis</h3>
                <ul>
                  {(selectedService.documentsRequis || selectedService.documents || []).map((doc, idx) => (
                    <li key={idx}>{doc}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3><i className="fas fa-list-ol"></i> Démarches à suivre</h3>
                <ol>
                  {(selectedService.procedure || selectedService.steps || []).map((step, idx) => (
                    <li key={idx}>{typeof step === 'object' ? step.instruction : step}</li>
                  ))}
                </ol>
              </div>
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

        /* HERO */
        .hero-services {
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
          background: url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920') center/cover;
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

        /* STATS BANNER */
        .stats-banner {
          background: linear-gradient(135deg, #0f172a, #1e293b);
          padding: 50px 0;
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
          background: linear-gradient(135deg, #f9a825, #fbbf24);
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

        /* CATÉGORIES */
        .categories-section {
          background: #f8fafc;
          padding: 35px 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .categories-buttons {
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .category-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 28px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          transition: all 0.3s;
        }

        .category-btn i {
          font-size: 16px;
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

        /* SERVICES GRILLE */
        .services-section {
          padding: 70px 0;
          background: #f1f5f9;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 35px;
        }

        .service-card {
          background: white;
          border-radius: 24px;
          padding: 35px;
          box-shadow: 0 15px 35px rgba(0,0,0,0.08);
          transition: all 0.4s ease;
          cursor: pointer;
          opacity: 0;
          transform: translateY(30px);
        }

        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 25px 45px rgba(0,0,0,0.15);
        }

        .service-card.fade-in-up {
          animation: fadeInUp 0.6s forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .service-icon {
          font-size: 56px;
          color: #2d7a4a;
          margin-bottom: 25px;
        }

        .service-card h3 {
          font-size: 22px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 12px;
        }

        .service-card p {
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 25px;
          font-size: 14px;
        }

        .service-footer {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid #e2e8f0;
        }

        .service-price, .service-delay {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
        }

        .service-price {
          background: #d1fae5;
          color: #059669;
          padding: 5px 14px;
          border-radius: 25px;
        }

        .service-delay {
          color: #64748b;
        }

        .service-link {
          color: #2d7a4a;
          font-weight: 600;
          font-size: 14px;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .service-link:hover {
          transform: translateX(5px);
        }

        .no-services {
          text-align: center;
          padding: 80px 20px;
          background: white;
          border-radius: 24px;
        }

        .no-services i {
          font-size: 64px;
          color: #cbd5e1;
          margin-bottom: 20px;
        }

        .no-services p {
          color: #64748b;
          font-size: 16px;
        }

        /* HORAIRES */
        .horaires-section {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          padding: 60px 0;
        }

        .horaires-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .horaires-text h2 {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .horaires-text p {
          opacity: 0.9;
          font-size: 16px;
        }

        .horaires-list {
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          padding: 28px;
        }

        .horaire-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 0;
          border-bottom: 1px solid rgba(255,255,255,0.15);
        }

        .horaire-item:last-child {
          border-bottom: none;
        }

        .horaire-item i {
          margin-right: 8px;
          width: 24px;
        }

        .heure {
          font-weight: 700;
        }

        /* MODAL */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.85);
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
          max-width: 700px;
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
          transition: all 0.3s;
          z-index: 10;
        }

        .modal-close:hover {
          transform: scale(1.1);
          background: #f1f5f9;
        }

        .modal-header {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          color: white;
          padding: 35px;
          text-align: center;
        }

        .modal-icon {
          font-size: 72px;
          margin-bottom: 15px;
        }

        .modal-header h2 {
          font-size: 28px;
          font-weight: 700;
        }

        .modal-body {
          padding: 35px;
        }

        .modal-description {
          color: #475569;
          line-height: 1.8;
          margin-bottom: 30px;
          font-size: 15px;
        }

        .modal-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
        }

        .info-card {
          background: #f8fafc;
          padding: 20px;
          border-radius: 16px;
          text-align: center;
        }

        .info-card i {
          font-size: 28px;
          color: #2d7a4a;
          margin-bottom: 10px;
        }

        .info-card span {
          display: block;
          font-size: 12px;
          color: #64748b;
          margin-bottom: 5px;
        }

        .info-card strong {
          font-size: 18px;
          color: #1a5c2e;
          font-weight: 700;
        }

        .modal-section {
          margin-bottom: 30px;
        }

        .modal-section h3 {
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .modal-section h3 i {
          color: #f9a825;
        }

        .modal-section ul, .modal-section ol {
          padding-left: 25px;
          color: #475569;
          line-height: 1.8;
        }

        .modal-section li {
          margin-bottom: 10px;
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
          .services-grid { grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 36px; }
          .hero-subtitle { font-size: 16px; }
          .services-grid { grid-template-columns: 1fr; }
          .horaires-content { grid-template-columns: 1fr; text-align: center; gap: 30px; }
          .categories-buttons { gap: 10px; }
          .category-btn { padding: 8px 18px; font-size: 12px; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
          .modal-header h2 { font-size: 22px; }
          .modal-info { grid-template-columns: 1fr; }
          .horaires-text h2 { justify-content: center; }
        }

        @media (max-width: 480px) {
          .hero-title { font-size: 28px; }
          .stats-grid { grid-template-columns: 1fr; }
          .service-footer { flex-direction: column; gap: 12px; align-items: center; }
        }
      `}</style>
    </div>
  );
}