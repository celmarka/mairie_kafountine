import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Commune() {
  const [isVisible, setIsVisible] = useState(false);
  const [chiffresClef, setChiffresClef] = useState(null);
  const [infrastructures, setInfrastructures] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    setIsVisible(true);
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [chiffresRes, infrastructuresRes] = await Promise.all([
        api.get("/chiffres-clef"),
        api.get("/infrastructures")
      ]);
      
      const chiffresData = chiffresRes.data.data;
      const infrastructuresData = infrastructuresRes.data.data;
      
      console.log("📊 Chiffres clés reçus:", chiffresData);
      console.log("🏗️ Infrastructures reçues:", infrastructuresData);
      
      setChiffresClef(chiffresData);
      setInfrastructures(infrastructuresData);
      
    } catch (error) {
      console.error("❌ Erreur chargement données:", error);
    } finally {
      setLoading(false);
    }
  };

  const activities = [
    { id: "peche", name: "Pêche", icon: "fas fa-fish", color: "blue", stats: "+2000 pêcheurs", statIcon: "fas fa-users", description: "Activité principale avec un port moderne et une flotte de pêche artisanale." },
    { id: "tourisme", name: "Tourisme", icon: "fas fa-umbrella-beach", color: "green", stats: "+5000 visiteurs/an", statIcon: "fas fa-calendar-alt", description: "Plages magnifiques, écotourisme et découverte de la culture casamançaise." },
    { id: "commerce", name: "Commerce", icon: "fas fa-store", color: "yellow", stats: "2 marchés", statIcon: "fas fa-building", description: "Marchés hebdomadaires et échanges dynamiques avec les régions voisines." },
    { id: "agriculture", name: "Agriculture", icon: "fas fa-tractor", color: "orange", stats: "+3000 agriculteurs", statIcon: "fas fa-leaf", description: "Culture du riz, de l'arachide, du maïs et des fruits tropicaux." }
  ];

  const filteredActivities = activeFilter === "all" 
    ? activities 
    : activities.filter(a => a.id === activeFilter);

  const getActivityColor = (color) => {
    const colors = {
      blue: "linear-gradient(135deg, #3b82f6, #06b6d4)",
      green: "linear-gradient(135deg, #22c55e, #10b981)",
      yellow: "linear-gradient(135deg, #f59e0b, #ef4444)",
      orange: "linear-gradient(135deg, #f97316, #ea580c)"
    };
    return colors[color] || colors.blue;
  };

  const getBadgeColor = (color) => {
    const colors = {
      blue: { bg: "#dbeafe", text: "#2563eb" },
      green: { bg: "#d1fae5", text: "#059669" },
      yellow: { bg: "#fef3c7", text: "#d97706" },
      orange: { bg: "#ffedd5", text: "#ea580c" }
    };
    return colors[color] || colors.blue;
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
    <div className="commune-container">
      {/* HERO */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-sun"></i> Bienvenue en Casamance
          </div>
          <h1 className="hero-title">Kafountine</h1>
          <p className="hero-subtitle">Une commune dynamique au cœur du Sénégal</p>
          <div className="hero-tags">
            <button className="hero-tag orange"><i className="fas fa-tractor"></i> Agriculture</button>
            <button className="hero-tag blue"><i className="fas fa-water"></i> Côte Atlantique</button>
            <button className="hero-tag green"><i className="fas fa-palm-tree"></i> Casamance</button>
            <button className="hero-tag yellow"><i className="fas fa-fish"></i> Terre de Pêche</button>
            <button className="hero-tag teal"><i className="fas fa-leaf"></i> Écotourisme</button>
          </div>
        </div>
        <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
        </svg>
      </div>

      {/* STATISTIQUES - Données dynamiques */}
      <div className="stats-section">
        <div className="container">
          <div className="section-header">
            <span>Chiffres clés</span>
            <h2>Kafountine en bref</h2>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon green">
                <i className="fas fa-users"></i>
              </div>
              <h3>Population</h3>
              <p className="stat-number green">{chiffresClef?.habitants?.toLocaleString() || "18 500"}+</p>
              <p>habitants</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon blue">
                <i className="fas fa-map-marked-alt"></i>
              </div>
              <h3>Superficie</h3>
              <p className="stat-number blue">{chiffresClef?.superficie || "560"} km²</p>
              <p>de territoire</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon yellow">
                <i className="fas fa-tree"></i>
              </div>
              <h3>Villages</h3>
              <p className="stat-number yellow">{chiffresClef?.villages || "42"}</p>
              <p>communautés</p>
            </div>
          </div>
        </div>
      </div>

      {/* INFRASTRUCTURES */}
      <div className="infrastructures-section">
        <div className="container">
          <div className="section-header">
            <span>Nos infrastructures</span>
            <h2>Équipements de la commune</h2>
          </div>
          <div className="infrastructures-grid">
            <div className="infra-card">
              <div className="infra-icon">
                <i className={infrastructures?.icones?.ecolesPrimaires || "fas fa-school"}></i>
              </div>
              <div className="infra-number">{infrastructures?.ecolesPrimaires || 0}</div>
              <div className="infra-label">Écoles primaires</div>
            </div>
            <div className="infra-card">
              <div className="infra-icon">
                <i className={infrastructures?.icones?.cem || "fas fa-chalkboard-user"}></i>
              </div>
              <div className="infra-number">{infrastructures?.cem || 0}</div>
              <div className="infra-label">CEM</div>
            </div>
            <div className="infra-card">
              <div className="infra-icon">
                <i className={infrastructures?.icones?.lycees || "fas fa-graduation-cap"}></i>
              </div>
              <div className="infra-number">{infrastructures?.lycees || 0}</div>
              <div className="infra-label">Lycées</div>
            </div>
            <div className="infra-card">
              <div className="infra-icon">
                <i className={infrastructures?.icones?.casesSante || "fas fa-hospital-user"}></i>
              </div>
              <div className="infra-number">{infrastructures?.casesSante || 0}</div>
              <div className="infra-label">Cases de santé</div>
            </div>
            <div className="infra-card">
              <div className="infra-icon">
                <i className={infrastructures?.icones?.marches || "fas fa-store"}></i>
              </div>
              <div className="infra-number">{infrastructures?.marches || 0}</div>
              <div className="infra-label">Marchés</div>
            </div>
          </div>
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="description-section">
        <div className="description-overlay"></div>
        <div className="container description-content">
          <div className="description-text">
            <span>À propos</span>
            <h2>Bienvenue à Kafountine</h2>
            <p>
              Située au cœur de la <strong>Casamance</strong>, Kafountine est une commune dynamique 
              alliant tradition et modernité. Entre lagunes, mangroves et océan, 
              notre territoire offre un cadre de vie exceptionnel propice au 
              développement économique et touristique.
            </p>
            <div className="description-features">
              <span><i className="fas fa-check-circle"></i> Cadre de vie exceptionnel</span>
              <span><i className="fas fa-leaf"></i> Développement durable</span>
            </div>
          </div>
          <div className="description-cards">
            <div className="float-card">
              <i className="fas fa-trophy"></i> Commune pilote 2024
            </div>
            <div className="float-card offset">
              <i className="fas fa-star"></i> Destination touristique
            </div>
            <div className="float-card">
              <i className="fas fa-handshake"></i> Partenariats internationaux
            </div>
            <div className="float-card offset2">
              <i className="fas fa-seedling"></i> Écologie engagée
            </div>
          </div>
        </div>
      </div>

      {/* ACTIVITÉS PRINCIPALES */}
      <div className="activities-section">
        <div className="container">
          <div className="section-header">
            <span>Notre économie</span>
            <h2>Activités principales</h2>
            <div className="header-line"></div>
          </div>
          
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
              onClick={() => setActiveFilter("all")}
            >
              <i className="fas fa-th-large"></i> Toutes
            </button>
            <button 
              className={`filter-btn orange ${activeFilter === "peche" ? "active" : ""}`}
              onClick={() => setActiveFilter("peche")}
            >
              <i className="fas fa-fish"></i> Pêche
            </button>
            <button 
              className={`filter-btn blue ${activeFilter === "tourisme" ? "active" : ""}`}
              onClick={() => setActiveFilter("tourisme")}
            >
              <i className="fas fa-umbrella-beach"></i> Tourisme
            </button>
            <button 
              className={`filter-btn yellow ${activeFilter === "commerce" ? "active" : ""}`}
              onClick={() => setActiveFilter("commerce")}
            >
              <i className="fas fa-store"></i> Commerce
            </button>
            <button 
              className={`filter-btn teal ${activeFilter === "agriculture" ? "active" : ""}`}
              onClick={() => setActiveFilter("agriculture")}
            >
              <i className="fas fa-tractor"></i> Agriculture
            </button>
          </div>

          <div className="activities-grid">
            {filteredActivities.map((activity, index) => {
              const badgeColors = getBadgeColor(activity.color);
              return (
                <div key={index} className="activity-card">
                  <div className="activity-icon" style={{ background: getActivityColor(activity.color) }}>
                    <i className={activity.icon}></i>
                  </div>
                  <h3>{activity.name}</h3>
                  <p>{activity.description}</p>
                  <span className="activity-badge" style={{ background: badgeColors.bg, color: badgeColors.text }}>
                    <i className={activity.statIcon}></i> {activity.stats}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CARTE GOOGLE MAPS */}
      <div className="map-section">
        <div className="container">
          <div className="section-header">
            <span>Nous trouver</span>
            <h2><i className="fas fa-map-marker-alt"></i> Localisation</h2>
            <p>Venez nous rencontrer à la mairie</p>
          </div>
          <div className="map-container">
            <iframe
              title="Carte de Kafountine"
              className="map-iframe"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.6938331169385!2d-16.742783225846225!3d12.927389015847869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xedd4d93ee843cc7%3A0xbf3c18fd987d8fac!2sMairie%20de%20la%20communaut%C3%A9%20rurale%20de%20Kafountine!5e0!3m2!1sfr!2ssn!4v1777282919008!5m2!1sfr!2ssn"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="map-actions">
            <a href="https://maps.google.com/?q=Mairie+de+la+communaut%C3%A9+rurale+de+Kafountine" target="_blank" rel="noopener noreferrer" className="map-link">
              <i className="fas fa-external-link-alt"></i> Ouvrir dans Google Maps
            </a>
          </div>
        </div>
      </div>

      {/* BANDEAU FINAL */}
      <div className="footer-stats">
        <div className="container">
          <div className="footer-stats-grid">
            <div>
              <div><i className="fas fa-hard-hat"></i></div>
              <div className="stat-number">{chiffresClef?.projetsRealises || 15}+</div>
              <div>Projets réalisés</div>
            </div>
            <div>
              <div><i className="fas fa-school"></i></div>
              <div className="stat-number">{infrastructures?.ecolesPrimaires || 0}</div>
              <div>Écoles primaires</div>
            </div>
            <div>
              <div><i className="fas fa-hospital-user"></i></div>
              <div className="stat-number">{infrastructures?.casesSante || 0}</div>
              <div>Centres de santé</div>
            </div>
            <div>
              <div><i className="fas fa-bolt"></i></div>
              <div className="stat-number">100%</div>
              <div>Électrification rurale</div>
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

        /* HERO */
        .hero-section {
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
          background: rgba(0,0,0,0.3);
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .hero-badge {
          display: inline-block;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          padding: 8px 20px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 20px;
        }

        .hero-badge i {
          margin-right: 8px;
        }

        .hero-title {
          font-size: 72px;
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

        .hero-tags {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin-top: 30px;
        }

        .hero-tag {
          background: rgba(255,255,255,0.15);
          padding: 10px 22px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 500;
          backdrop-filter: blur(10px);
          transition: all 0.3s;
          border: none;
          cursor: pointer;
          color: white;
        }

        .hero-tag i {
          margin-right: 8px;
        }

        .hero-tag:hover {
          transform: translateY(-2px);
        }

        .hero-tag.orange { background: rgba(249,115,22,0.8); }
        .hero-tag.blue { background: rgba(59,130,246,0.8); }
        .hero-tag.green { background: rgba(34,197,94,0.8); }
        .hero-tag.yellow { background: rgba(245,158,11,0.8); }
        .hero-tag.teal { background: rgba(20,184,166,0.8); }

        .hero-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
        }

        /* SECTION HEADER */
        .section-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .section-header span {
          color: #2d7a4a;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-size: 13px;
        }

        .section-header h2 {
          font-size: 38px;
          color: #1e293b;
          margin-top: 10px;
          font-weight: 700;
        }

        .section-header h2 i {
          color: #f9a825;
          margin-right: 8px;
        }

        .header-line {
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #f9a825, #2d7a4a);
          margin: 20px auto 0;
          border-radius: 2px;
        }

        /* INFRASTRUCTURES SECTION */
        .infrastructures-section {
          padding: 80px 0;
          background: #f8fafc;
        }

        .infrastructures-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 30px;
          margin-top: 40px;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
        }

        .infra-card {
          text-align: center;
          padding: 35px 20px;
          background: white;
          border-radius: 20px;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }

        .infra-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 35px rgba(0,0,0,0.1);
        }

        .infra-icon {
          font-size: 48px;
          background: linear-gradient(135deg, #2e7d32, #1565c0);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          margin-bottom: 15px;
        }

        .infra-number {
          font-size: 36px;
          font-weight: 800;
          color: #1e293b;
          font-family: 'Playfair Display', serif;
        }

        .infra-label {
          font-size: 14px;
          color: #64748b;
          font-weight: 500;
          margin-top: 8px;
        }

        /* FILTRES */
        .filter-buttons {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 10px 24px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px solid #e2e8f0;
          background: white;
          color: #64748b;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .filter-btn i {
          font-size: 14px;
        }

        .filter-btn:hover {
          transform: translateY(-2px);
          border-color: #f97316;
          color: #f97316;
        }

        .filter-btn.active {
          background: #f97316;
          border-color: #f97316;
          color: white;
        }

        .filter-btn.orange.active { background: #f97316; border-color: #f97316; }
        .filter-btn.blue.active { background: #3b82f6; border-color: #3b82f6; }
        .filter-btn.yellow.active { background: #f59e0b; border-color: #f59e0b; }
        .filter-btn.teal.active { background: #14b8a6; border-color: #14b8a6; }

        /* STATISTIQUES */
        .stats-section {
          padding: 80px 0;
          background: #f8fafc;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }

        .stat-card {
          background: white;
          border-radius: 20px;
          padding: 40px 20px;
          text-align: center;
          box-shadow: 0 15px 35px rgba(0,0,0,0.08);
          transition: all 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 45px rgba(0,0,0,0.12);
        }

        .stat-icon {
          width: 85px;
          height: 85px;
          margin: 0 auto 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 38px;
        }

        .stat-icon.green { background: linear-gradient(135deg, #d1fae5, #a7f3d0); color: #059669; }
        .stat-icon.blue { background: linear-gradient(135deg, #dbeafe, #bfdbfe); color: #2563eb; }
        .stat-icon.yellow { background: linear-gradient(135deg, #fef3c7, #fde68a); color: #d97706; }

        .stat-card h3 {
          font-size: 18px;
          font-weight: 600;
          color: #64748b;
          margin-bottom: 10px;
        }

        .stat-number {
          font-size: 44px;
          font-weight: 800;
          margin: 10px 0 5px;
        }

        .stat-number.green { color: #059669; }
        .stat-number.blue { color: #2563eb; }
        .stat-number.yellow { color: #d97706; }

        /* DESCRIPTION */
        .description-section {
          position: relative;
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          padding: 100px 0;
          overflow: hidden;
        }

        .description-overlay {
          position: absolute;
          inset: 0;
          background: url('https://images.unsplash.com/photo-1547471080-7cc2caa01e72?w=1920') center/cover;
          opacity: 0.1;
        }

        .description-content {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .description-text {
          color: white;
        }

        .description-text span {
          color: #f9a825;
          font-weight: 600;
          letter-spacing: 2px;
          font-size: 13px;
          text-transform: uppercase;
        }

        .description-text h2 {
          font-size: 42px;
          font-weight: 700;
          margin: 15px 0 25px;
        }

        .description-text p {
          font-size: 18px;
          line-height: 1.7;
          opacity: 0.9;
          font-weight: 400;
        }

        .description-features {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-top: 30px;
        }

        .description-features span {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.15);
          padding: 10px 20px;
          border-radius: 40px;
          font-size: 14px;
          font-weight: 500;
          color: white;
        }

        .description-features span i {
          color: #f9a825;
        }

        .description-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .float-card {
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(10px);
          padding: 25px;
          border-radius: 20px;
          text-align: center;
          color: white;
          font-weight: 600;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .float-card i {
          font-size: 28px;
          color: #f9a825;
        }

        .float-card:hover {
          background: rgba(255,255,255,0.2);
          transform: scale(1.02);
        }

        .float-card.offset { transform: translateY(15px); }
        .float-card.offset2 { transform: translateY(-15px); }

        /* ACTIVITÉS */
        .activities-section {
          padding: 80px 0;
          background: white;
        }

        .activities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 35px;
        }

        .activity-card {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          text-align: center;
          transition: all 0.3s;
        }

        .activity-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.12);
        }

        .activity-icon {
          height: 140px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 64px;
          color: white;
        }

        .activity-card h3 {
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
          margin: 25px 0 12px;
        }

        .activity-card p {
          color: #64748b;
          padding: 0 25px;
          line-height: 1.6;
          font-size: 14px;
        }

        .activity-badge {
          display: inline-block;
          margin: 20px 0 30px;
          padding: 8px 20px;
          border-radius: 40px;
          font-size: 13px;
          font-weight: 600;
        }

        .activity-badge i {
          margin-right: 6px;
        }

        /* MAP */
        .map-section {
          padding: 80px 0;
          background: #f1f5f9;
        }

        .map-container {
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          border: 4px solid white;
        }

        .map-iframe {
          width: 100%;
          height: 400px;
          border: none;
        }

        .map-actions {
          text-align: center;
          margin-top: 18px;
        }

        .map-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #f1f5f9;
          color: #1a5c2e;
          padding: 12px 25px;
          border-radius: 40px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.3s;
        }

        .map-link:hover {
          background: #2d7a4a;
          color: white;
          transform: translateY(-2px);
        }

        /* FOOTER STATS */
        .footer-stats {
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: white;
          padding: 60px 0;
        }

        .footer-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          text-align: center;
        }

        .footer-stats-grid > div {
          padding: 20px;
        }

        .footer-stats-grid > div > div:first-child {
          font-size: 42px;
          margin-bottom: 12px;
          color: #f9a825;
        }

        .footer-stats-grid .stat-number {
          font-size: 34px;
          font-weight: 800;
          color: #f9a825;
          margin-bottom: 8px;
        }

        .footer-stats-grid > div > div:last-child {
          font-size: 15px;
          font-weight: 500;
          color: #cbd5e1;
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

        /* RESPONSIVE */
        @media (max-width: 992px) {
          .hero-title { font-size: 56px; }
          .description-text h2 { font-size: 36px; }
          .infrastructures-grid { grid-template-columns: repeat(3, 1fr); gap: 20px; }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 42px; }
          .hero-subtitle { font-size: 16px; }
          .description-content { grid-template-columns: 1fr; text-align: center; }
          .description-features { justify-content: center; }
          .description-cards { grid-template-columns: 1fr; }
          .float-card.offset, .float-card.offset2 { transform: none; }
          .section-header h2 { font-size: 30px; }
          .stats-grid { grid-template-columns: 1fr; }
          .activities-grid { grid-template-columns: 1fr; }
          .footer-stats-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
          .filter-buttons { gap: 8px; }
          .filter-btn { padding: 6px 16px; font-size: 12px; }
          .infrastructures-grid { grid-template-columns: repeat(2, 1fr); gap: 15px; }
          .map-iframe { height: 300px; }
        }

        @media (max-width: 480px) {
          .hero-title { font-size: 32px; }
          .hero-tag { font-size: 11px; padding: 6px 12px; }
          .footer-stats-grid { grid-template-columns: 1fr; }
          .filter-buttons { gap: 6px; }
          .filter-btn { padding: 5px 12px; font-size: 11px; }
          .infrastructures-grid { grid-template-columns: 1fr; max-width: 280px; margin: 0 auto; }
          .map-iframe { height: 250px; }
        }
      `}</style>
    </div>
  );
}