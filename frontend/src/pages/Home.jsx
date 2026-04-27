import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import kafountineBg from '../assets/kafountine.jpg';
import logo from '../assets/logo.png'; // Import du logo

//les états 
export default function Home() {
  const navigate = useNavigate();
  const [projets, setProjets] = useState([]);
  const [actualites, setActualites] = useState([]);
  const [chiffresClef, setChiffresClef] = useState(null);
  const [motDuMaire, setMotDuMaire] = useState(null);
  const [infrastructures, setInfrastructures] = useState(null);
  const [loading, setLoading] = useState(true);

const [newsletterEmail, setNewsletterEmail] = useState("");
const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
const [newsletterLoading, setNewsletterLoading] = useState(false);
const [newsletterError, setNewsletterError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Appel à toutes les APIs nécessaires
        const [projetsRes, actualitesRes, chiffresRes, motMaireRes,infrastructuresRes] = await Promise.all([
          api.get('/projets'),
          api.get('/actualites'),
          api.get('/chiffres-clef'),
          api.get('/mot-du-maire'),
          api.get('/infrastructures')
        ]);
        
        console.log("Mot du maire reçu:", motMaireRes.data);
        
        setProjets(projetsRes.data.data?.slice(0, 3) || []);
        setActualites(actualitesRes.data.data?.slice(0, 3) || []);
        setChiffresClef(chiffresRes.data.data);
        setMotDuMaire(motMaireRes.data.data);
        setInfrastructures(infrastructuresRes.data.data);
      } catch (error) {
        console.error('Erreur chargement données:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getStatutLabel = (statut) => {
    switch(statut) {
      case 'en_cours': return 'En cours';
      case 'termine': return 'Terminé';
      case 'a_venir': return 'À venir';
      default: return statut;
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

  const getStatutClass = (statut) => {
    switch(statut) {
      case 'en_cours': return 'en-cours';
      case 'termine': return 'termine';
      case 'a_venir': return 'a-venir';
      default: return '';
    }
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
            background: linear-gradient(135deg, #e8f5e9, #e3f2fd);
          }
          .loading-spinner {
            width: 60px;
            height: 60px;
            border: 3px solid rgba(46,125,50,0.2);
            border-top-color: #2e7d32;
            border-radius: 50%;
            animation: spin 1s ease infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      {/* HERO SECTION AVEC LOGO */}
      <div className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-bg" style={{ backgroundImage: `url(${kafountineBg})` }}></div>
        <div className="hero-waves">
          <svg className="waves" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
            <path fill="rgba(255,255,255,0.1)" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,208C384,203,480,181,576,181.3C672,181,768,203,864,208C960,213,1056,203,1152,186.7C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
        <div className="hero-content">
          {/* Logo ajouté dans la hero */}
          <div className="hero-logo">
            <img src={logo} alt="Logo Kafountine" className="hero-logo-img" />
          </div>
          <div className="hero-badge">
            <i className="fas fa-leaf"></i>
            MAIRIE DE KAFOUNTINE
          </div>
          <h1>
            <span className="green-text">Kafountine</span>
            <span className="light-text">Au cœur de la Casamance</span>
          </h1>
          <div className="hero-divider"></div>
          <p>Entre plantation verdoyante et océan Atlantique, bâtissons ensemble une commune prospère et paisible</p>
          <div className="hero-buttons">
            <button onClick={() => navigate('/projets')} className="btn-primary">
              <i className="fas fa-seedling"></i>
              Explorer nos projets
            </button>
            <button onClick={() => navigate('/contact')} className="btn-outline">
              <i className="fas fa-hand-peace"></i>
              Nous contacter
            </button>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Découvrir</span>
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>
    
      {/* STATISTIQUES - Données dynamiques depuis la table ChiffresClef */}
      <div className="stats-section">
        <div className="section-title">
          <span className="title-tag">
            <i className="fas fa-chart-simple"></i>
            NOTRE COMMUNE EN CHIFFRES
          </span>
          <h2>Kafountine en quelques données</h2>
          <div className="title-decoration">
            <span className="dot-green"></span>
            <span className="dot-blue"></span>
            <span className="dot-white"></span>
          </div>
        </div>
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">
              <i className={chiffresClef?.icones?.habitants || "fas fa-users"}></i>
            </div>
            <div className="stat-number">{chiffresClef?.habitants?.toLocaleString() || "28 500"}+</div>
            <div className="stat-label">Habitants</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className={chiffresClef?.icones?.superficie || "fas fa-water"}></i>
            </div>
            <div className="stat-number">{chiffresClef?.superficie || "560"} km²</div>
            <div className="stat-label">Superficie</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className={chiffresClef?.icones?.villages || "fas fa-tree"}></i>
            </div>
            <div className="stat-number">{chiffresClef?.villages || "12"}</div>
            <div className="stat-label">Villages</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className={chiffresClef?.icones?.projetsRealises || "fas fa-hard-hat"}></i>
            </div>
            <div className="stat-number">{chiffresClef?.projetsRealises || "15"}+</div>
            <div className="stat-label">Projets réalisés</div>
          </div>
        </div>
      </div>
      {/* SECTION INFRASTRUCTURES */}
<div className="infrastructures-section">
  <div className="container">
    <div className="section-header">
      <span className="section-tag">
        <i className="fas fa-building"></i>
        INFRASTRUCTURES
      </span>
      <h2>Équipements de la commune</h2>
      <p>Découvrez les infrastructures disponibles à Kafountine</p>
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
      {/* MOT DU MAIRE - Données dynamiques depuis la table MotDuMaire */}
      <div className="mayor-section">
        <div className="mayor-image">
          <div className="mayor-frame">
            <div className="mayor-portrait">
              {/* Gestion de la photo avec vérification */}
              {motDuMaire?.photo && motDuMaire.photo !== "" ? (
                <img 
                  src={motDuMaire.photo.startsWith('http') ? motDuMaire.photo : `http://localhost:5000${motDuMaire.photo}`} 
                  alt={`${motDuMaire.prenom} ${motDuMaire.nom}`}
                  className="mayor-photo"
                  onError={(e) => {
                    console.error("Erreur chargement photo:", motDuMaire.photo);
                    e.target.style.display = 'none';
                    e.target.parentElement.insertAdjacentHTML('afterbegin', '<i class="fas fa-user-tie"></i>');
                    e.target.remove();
                  }}
                />
              ) : (
                <i className="fas fa-user-tie"></i>
              )}
              <div className="mayor-name">{motDuMaire?.prenom || "Abdoulaye"} {motDuMaire?.nom || "Diop"}</div>
              <div className="mayor-title">{motDuMaire?.fonction || "Maire de Kafountine"}</div>
              <div className="mayor-quote">"{motDuMaire?.slogan || "La paix est notre plus belle richesse"}"</div>
            </div>
          </div>
        </div>
        <div className="mayor-message">
          <div className="message-label">
            <i className="fas fa-quote-left"></i>
            MOT DU MAIRE
          </div>
          <h2>{motDuMaire?.slogan || "Ensemble, cultivons l'avenir de Kafountine"}</h2>
          <p className="quote">
            "{motDuMaire?.sesMots || "Notre commune, bénie par une nature généreuse et bordée par l'océan, est une terre d'espoir et de développement. Avec votre participation active et notre engagement commun, nous ferons de Kafountine un modèle de transparence, de progrès et de paix en Casamance."}"
          </p>
          <div className="signature">
            <div className="signature-line"></div>
            <p>
              <i className="fas fa-signature"></i>
              {motDuMaire?.prenom || "Abdoulaye"} {motDuMaire?.nom || "Diop"} — {motDuMaire?.fonction || "Maire de Kafountine"}
            </p>
          </div>
        </div>
      </div>

      {/* PROJETS SECTION */}
      <div className="projects-section">
        <div className="section-header">
          <span className="section-tag">
            <i className="fas fa-seedling"></i>
            NOS RÉALISATIONS
          </span>
          <h2>Projets qui <span className="green-gradient">font germer</span> l'avenir</h2>
          <p>Découvrez les initiatives qui transforment notre commune au quotidien</p>
        </div>
        <div className="projects-container">
          {projets.length > 0 ? (
            projets.map((projet) => (
              <div key={projet._id} className="project-card">
                <div className="project-image">
                  {projet.image ? (
                    <img src={`http://localhost:5000${projet.image}`} alt={projet.titre} />
                  ) : (
                    <div className="image-fallback">
                      <i className="fas fa-seedling"></i>
                    </div>
                  )}
                  <div className={`project-status ${getStatutClass(projet.statut)}`}>
                    <i className="fas fa-circle"></i>
                    {getStatutLabel(projet.statut)}
                  </div>
                </div>
                <div className="project-content">
                  <h3>{projet.titre}</h3>
                  <p>{projet.description}</p>
                  <button onClick={() => navigate('/projets')} className="project-link">
                    En savoir plus <i className="fas fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-data">Aucun projet disponible</div>
          )}
        </div>
      </div>

      {/* ACTUALITÉS SECTION */}
      <div className="news-section">
        <div className="section-header">
          <span className="section-tag">
            <i className="fas fa-newspaper"></i>
            ACTUALITÉS
          </span>
          <h2>Dernières <span className="blue-gradient">nouvelles</span> de Kafountine</h2>
          <p>Restez informés de la vie de notre commune</p>
        </div>
        <div className="news-container">
          {actualites.length > 0 ? (
            actualites.map((actu) => (
              <div key={actu._id} className="news-card">
                <div className="news-icon">
                  {actu.typeMedia === 'video' ? (
                    <i className="fas fa-play-circle"></i>
                  ) : (
                    <i className="fas fa-file-alt"></i>
                  )}
                </div>
                <div className="news-date">
                  <span className="news-day">{new Date(actu.date).getDate()}</span>
                  <span className="news-month">{new Date(actu.date).toLocaleString('fr-FR', { month: 'long' })}</span>
                  <span className="news-year">{new Date(actu.date).getFullYear()}</span>
                </div>
                <div className="news-content">
                  <h3>{actu.titre}</h3>
                  <p>{actu.contenu?.substring(0, 120)}...</p>
                  <button onClick={() => navigate('/actualites')} className="news-readmore">
                    Lire la suite <i className="fas fa-long-arrow-alt-right"></i>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-data">Aucune actualité disponible</div>
          )}
        </div>
      </div>

      {/* NEWSLETTER SECTION */}
<div className="newsletter-section">
  <div className="peace-dove">
    <i className="fas fa-dove"></i>
  </div>
  <div className="newsletter-content">
    <i className="fas fa-envelope-open-text"></i>
    <h3>Restez connecté avec Kafountine</h3>
    <p>Recevez toutes nos actualités et nos projets directement dans votre boîte mail<br />dans un esprit de paix et de partage</p>
    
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

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

        :root {
          --green-plantation: #2e7d32;
          --green-light: #4caf50;
          --green-soft: #e8f5e9;
          --blue-ocean: #1565c0;
          --blue-light: #42a5f5;
          --blue-soft: #e3f2fd;
          --white-paix: #ffffff;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
        }

        /* HERO SECTION */
        .hero {
          height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          filter: brightness(0.35);
          transform: scale(1.05);
          animation: zoomBg 20s ease infinite alternate;
        }

        @keyframes zoomBg {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(46,125,50,0.3), rgba(21,101,192,0.3));
        }

        .hero-waves {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          z-index: 2;
        }

        .waves {
          width: 100%;
          height: auto;
        }

        .hero-content {
          position: relative;
          z-index: 3;
          text-align: center;
          max-width: 900px;
          padding: 20px;
          animation: fadeInUp 1s ease;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* NOUVEAU STYLE POUR LE LOGO DANS LA HERO */
        .hero-logo {
          margin-bottom: 25px;
          display: flex;
          justify-content: center;
          animation: fadeInUp 1s ease;
        }

        .hero-logo-img {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid rgba(255,255,255,0.3);
          background: white;
          padding: 8px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          transition: transform 0.3s ease;
        }

        .hero-logo-img:hover {
          transform: scale(1.05);
          border-color: #f9a825;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          padding: 10px 28px;
          border-radius: 50px;
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: 600;
          color: white;
          margin-bottom: 30px;
          border: 1px solid rgba(255,255,255,0.3);
        }

        .hero-content h1 {
          font-family: 'Playfair Display', serif;
          font-size: 80px;
          font-weight: 700;
          margin-bottom: 20px;
          line-height: 1.1;
        }

        .green-text {
          color: #4caf50;
          display: block;
          font-size: 90px;
          text-shadow: 0 2px 30px rgba(76,175,80,0.3);
        }

        .light-text {
          color: white;
          font-size: 50px;
          display: block;
        }

        .hero-divider {
          width: 80px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #4caf50, #42a5f5, transparent);
          margin: 25px auto;
        }

        .hero-content p {
          font-size: 18px;
          color: rgba(255,255,255,0.9);
          margin-bottom: 40px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 25px;
          justify-content: center;
        }

        .btn-primary, .btn-outline {
          padding: 14px 38px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
          font-family: 'Inter', sans-serif;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .btn-primary {
          background: linear-gradient(135deg, #2e7d32, #4caf50);
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(46,125,50,0.3);
        }

        .btn-outline {
          background: transparent;
          border: 2px solid rgba(255,255,255,0.5);
          color: white;
        }

        .btn-outline:hover {
          background: rgba(255,255,255,0.1);
          transform: translateY(-3px);
          border-color: white;
        }

        .hero-scroll {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          color: white;
          font-size: 12px;
          cursor: pointer;
          z-index: 3;
        }

        .hero-scroll i {
          display: block;
          margin-top: 8px;
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }

        /* RESPONSIVE POUR LE LOGO */
        @media (max-width: 768px) {
          .hero-logo-img {
            width: 80px;
            height: 80px;
            padding: 5px;
          }
          .green-text { font-size: 50px; }
          .light-text { font-size: 30px; }
          .hero-content h1 { font-size: 50px; }
        }

        @media (max-width: 480px) {
          .hero-logo-img {
            width: 60px;
            height: 60px;
            padding: 4px;
          }
          .green-text { font-size: 40px; }
          .light-text { font-size: 24px; }
        }

        /* STATS SECTION */
        .stats-section {
          padding: 100px 20px;
          background: linear-gradient(135deg, #e8f5e9 0%, #e3f2fd 100%);
        }

        .section-title {
          text-align: center;
          margin-bottom: 60px;
        }

        .title-tag {
          color: #2e7d32;
          font-size: 12px;
          letter-spacing: 3px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 15px;
        }

        .section-title h2 {
          font-family: 'Playfair Display', serif;
          font-size: 42px;
          color: #1a1a2e;
          font-weight: 600;
          margin-bottom: 15px;
        }

        .title-decoration {
          display: flex;
          justify-content: center;
          gap: 8px;
        }

        .dot-green {
          width: 8px;
          height: 8px;
          background: #2e7d32;
          border-radius: 50%;
        }

        .dot-blue {
          width: 8px;
          height: 8px;
          background: #1565c0;
          border-radius: 50%;
        }

        .dot-white {
          width: 8px;
          height: 8px;
          background: #1a1a2e;
          border-radius: 50%;
        }

        .stats-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }

        .stat-card {
          text-align: center;
          padding: 45px 25px;
          background: white;
          border-radius: 20px;
          transition: all 0.4s ease;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }

        .stat-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(46,125,50,0.15);
        }

        .stat-icon {
          font-size: 48px;
          background: linear-gradient(135deg, #2e7d32, #1565c0);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          margin-bottom: 20px;
        }

        .stat-number {
          font-size: 48px;
          font-weight: 800;
          color: #1a1a2e;
          margin-bottom: 10px;
          font-family: 'Playfair Display', serif;
        }

        .stat-label {
          color: #666;
          font-size: 14px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* MAYOR SECTION - VERSION AMÉLIORÉE */
.mayor-section {
  max-width: 1200px;
  margin: 100px auto;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 70px;
  align-items: center;
  padding: 0 20px;
}

.mayor-frame {
  background: linear-gradient(135deg, #2e7d32, #1565c0);
  padding: 15px;
  border-radius: 35px;
  position: relative;
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
  transition: transform 0.3s ease;
}

.mayor-frame:hover {
  transform: translateY(-5px);
}

.mayor-portrait {
  background: linear-gradient(135deg, #f5f5f5, white);
  border-radius: 25px;
  padding: 40px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.mayor-photo {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 20px;
  border: 4px solid #fff;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.mayor-photo:hover {
  transform: scale(1.02);
  box-shadow: 0 15px 40px rgba(46,125,50,0.3);
}

/* Version responsive pour mobile */
@media (max-width: 768px) {
  .mayor-photo {
    width: 160px;
    height: 160px;
  }
}

@media (max-width: 480px) {
  .mayor-photo {
    width: 130px;
    height: 130px;
  }
}

        .mayor-portrait i {
          font-size: 90px;
          background: linear-gradient(135deg, #2e7d32, #1565c0);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          margin-bottom: 20px;
        }

        .mayor-name {
          font-size: 26px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 8px;
          font-family: 'Playfair Display', serif;
        }

        .mayor-title {
          color: #1565c0;
          font-size: 14px;
          font-weight: 500;
        }

        .mayor-quote {
          margin-top: 15px;
          font-size: 12px;
          color: #2e7d32;
          font-style: italic;
        }

        .message-label {
          color: #2e7d32;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          margin-bottom: 20px;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .mayor-message h2 {
          font-family: 'Playfair Display', serif;
          font-size: 48px;
          color: #1a1a2e;
          margin-bottom: 30px;
          line-height: 1.2;
        }

        .quote {
          font-size: 18px;
          line-height: 1.8;
          color: #444;
          margin-bottom: 30px;
          font-style: italic;
        }

        .signature-line {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #2e7d32, #1565c0);
          margin-bottom: 20px;
        }

        .signature p {
          font-weight: 600;
          color: #1a1a2e;
          font-size: 16px;
        }

        .signature i {
          color: #2e7d32;
          margin-right: 8px;
        }

        /* PROJECTS SECTION */
        .projects-section {
          padding: 100px 20px;
          background: #e8f5e9;
        }

        .section-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 60px;
        }

        .section-tag {
          color: #2e7d32;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 15px;
        }

        .section-header h2 {
          font-family: 'Playfair Display', serif;
          font-size: 52px;
          color: #1a1a2e;
          margin-bottom: 20px;
          font-weight: 600;
        }

        .green-gradient {
          background: linear-gradient(135deg, #2e7d32, #4caf50);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .blue-gradient {
          background: linear-gradient(135deg, #1565c0, #42a5f5);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .section-header p {
          color: #666;
          font-size: 16px;
        }

        .projects-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 35px;
        }

        .project-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.05);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .project-card:hover {
          transform: translateY(-15px);
          box-shadow: 0 30px 60px rgba(46,125,50,0.15);
        }

        .project-image {
          position: relative;
          height: 240px;
          overflow: hidden;
        }

        .project-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .project-card:hover .project-image img {
          transform: scale(1.1);
        }

        .image-fallback {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #2e7d32, #1565c0);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-fallback i {
          font-size: 60px;
          color: white;
        }

        .project-status {
          position: absolute;
          top: 15px;
          right: 15px;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .en-cours { background: rgba(255, 193, 7, 0.95); color: #f57c00; }
        .termine { background: rgba(76, 175, 80, 0.95); color: #2e7d32; }
        .a-venir { background: rgba(33, 150, 243, 0.95); color: #1565c0; }

        .project-content {
          padding: 28px;
        }

        .project-content h3 {
          font-size: 22px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 12px;
          font-family: 'Playfair Display', serif;
        }

        .project-content p {
          color: #666;
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .project-link {
          background: none;
          border: none;
          color: #2e7d32;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .project-link:hover {
          color: #1565c0;
          gap: 12px;
        }

        /* NEWS SECTION */
        .news-section {
          padding: 100px 20px;
          background: #e3f2fd;
          position: relative;
        }

        .news-container {
          max-width: 1000px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 25px;
          position: relative;
          z-index: 2;
        }

        .news-card {
          background: white;
          border-radius: 20px;
          display: flex;
          align-items: center;
          padding: 30px;
          gap: 25px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transition: all 0.3s ease;
        }

        .news-card:hover {
          transform: translateX(15px);
          box-shadow: 0 15px 40px rgba(21,101,192,0.15);
        }

        .news-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #1565c0, #42a5f5);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .news-icon i {
          font-size: 32px;
          color: white;
        }

        .news-date {
          text-align: center;
          min-width: 80px;
        }

        .news-day {
          display: block;
          font-size: 36px;
          font-weight: 800;
          background: linear-gradient(135deg, #1565c0, #42a5f5);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          font-family: 'Playfair Display', serif;
        }

        .news-month {
          font-size: 11px;
          text-transform: uppercase;
          color: #666;
        }

        .news-year {
          font-size: 10px;
          color: #999;
        }

        .news-content {
          flex: 1;
        }

        .news-content h3 {
          font-size: 20px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 10px;
        }

        .news-content p {
          color: #666;
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 15px;
        }

        .news-readmore {
          background: none;
          border: none;
          color: #1565c0;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .news-readmore:hover {
          color: #2e7d32;
          gap: 12px;
        }

        /* NEWSLETTER SECTION */
        .newsletter-section {
          background: linear-gradient(135deg, #e8f5e9 0%, #e3f2fd 100%);
          padding: 100px 20px;
          position: relative;
          overflow: hidden;
        }

        .peace-dove {
          position: absolute;
          top: 20%;
          right: 10%;
          font-size: 120px;
          color: rgba(46,125,50,0.05);
        }

        .newsletter-content {
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
          background: white;
          padding: 60px 50px;
          border-radius: 30px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.05);
        }

        .newsletter-content i {
          font-size: 60px;
          background: linear-gradient(135deg, #2e7d32, #1565c0);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          margin-bottom: 25px;
        }

        .newsletter-content h3 {
          font-size: 32px;
          color: #1a1a2e;
          margin-bottom: 15px;
          font-family: 'Playfair Display', serif;
        }

        .newsletter-content p {
          color: #666;
          margin-bottom: 35px;
          line-height: 1.6;
        }

        .newsletter-form {
          display: flex;
          gap: 15px;
        }

        .newsletter-form input {
          flex: 1;
          padding: 16px 24px;
          border: 2px solid #e0e0e0;
          background: white;
          border-radius: 50px;
          font-size: 14px;
          transition: all 0.3s ease;
        }
        input{
        height: 50px;
        }

        .newsletter-form input:focus {
          outline: none;
          border-color: #2e7d32;
        }

        .newsletter-form button {
          padding: 16px 32px;
          background: linear-gradient(135deg, #2e7d32, #4caf50);
          border: none;
          border-radius: 50px;
          font-weight: 600;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          height: 50px;
        }

        .newsletter-form button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(46,125,50,0.3);
        }

        .no-data {
          text-align: center;
          padding: 50px;
          color: #999;
        }

        /* RESPONSIVE */
        @media (max-width: 992px) {
          .green-text { font-size: 70px; }
          .light-text { font-size: 40px; }
          .stats-container { gap: 20px; }
          .stat-number { font-size: 36px; }
          .mayor-section { gap: 50px; }
          .mayor-message h2 { font-size: 38px; }
          .projects-container { grid-template-columns: repeat(2, 1fr); }
          .section-header h2 { font-size: 42px; }
        }

        @media (max-width: 768px) {
          .stats-container { grid-template-columns: repeat(2, 1fr); }
          .mayor-section { grid-template-columns: 1fr; text-align: center; }
          .signature-line { margin: 0 auto 20px; }
          .projects-container { grid-template-columns: 1fr; }
          .news-card { flex-direction: column; text-align: center; }
          .hero-buttons { flex-direction: column; gap: 15px; }
          .btn-primary, .btn-outline { width: 100%; justify-content: center; }
          .newsletter-form { flex-direction: column; }
          .newsletter-content { padding: 40px 25px; }
          .stat-number { font-size: 30px; }
          .green-text { font-size: 50px; }
          .light-text { font-size: 30px; }
          .hero-content h1 { font-size: 50px; }
          .section-header h2 { font-size: 32px; }
          .mayor-message h2 { font-size: 28px; }
        }

        @media (max-width: 480px) {
          .stats-container { grid-template-columns: 1fr; }
          .green-text { font-size: 40px; }
          .light-text { font-size: 24px; }
          .mayor-photo { width: 100px; height: 100px; }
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
  /* INFRASTRUCTURES SECTION */
.infrastructures-section {
  padding: 80px 0;
  background: #f8fafc;
}

.infrastructures-section {
  padding: 80px 0;
  background: #f8fafc;
  display: flex;
  justify-content: center;
}

.infrastructures-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 30px;
  margin-top: 40px;
  max-width: 1200px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding: 0 20px;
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

@media (max-width: 992px) {
  .infrastructures-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .infrastructures-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .infrastructures-grid {
    grid-template-columns: 1fr;
  }
}
      `}</style>
    </>
  );
}