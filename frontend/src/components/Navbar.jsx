import { useState } from 'react';
import { NavLink } from "react-router-dom";
import logo from '../assets/logo.png';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Simuler l'état de connexion (à remplacer par votre vrai état)
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Fonction pour savoir si un lien est actif
  const getActiveClass = ({ isActive }) => {
    return isActive ? "nav-link active" : "nav-link";
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          {/* Logo avec image */}
          <NavLink to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
            <img src={logo} alt="Logo Kafountine" className="logo-img" />
          </NavLink>

          {/* Bouton hamburger pour mobile */}
          <button className="hamburger" onClick={toggleMenu}>
            <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
          </button>

          {/* Menu desktop et mobile */}
          <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <NavLink to="/" className={getActiveClass} onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-home"></i> Accueil
            </NavLink>
            
            <NavLink to="/commune" className={getActiveClass} onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-city"></i> Commune
            </NavLink>
            
            <NavLink to="/projets" className={getActiveClass} onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-hard-hat"></i> Projets
            </NavLink>
            
            <NavLink to="/actualites" className={getActiveClass} onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-newspaper"></i> Actualités
            </NavLink>
            
            <NavLink to="/services" className={getActiveClass} onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-concierge-bell"></i> Services
            </NavLink>
            
            <NavLink to="/stages" className={getActiveClass} onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-graduation-cap"></i> Stages
            </NavLink>
            
            <NavLink to="/cv" className={getActiveClass} onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-file-alt"></i> CV
            </NavLink>
            
            <NavLink to="/galerie" className={getActiveClass} onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-camera-retro"></i> Galerie
            </NavLink>
            
            <NavLink to="/contact" className={getActiveClass} onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-envelope"></i> Contact
            </NavLink>
            
            {/* Bouton Connexion à droite */}
            <NavLink to="/adminlogin" className="login-btn" onClick={() => setIsMenuOpen(false)}>
              <i className="fas fa-key"></i> Connexion
            </NavLink>

            {/* Dashboard Admin - visible seulement si connecté */}
            {isLoggedIn && (
              <NavLink to="/admin/dashboard" className="dashboard-link" onClick={() => setIsMenuOpen(false)}>
                <i className="fas fa-chart-line"></i> Dashboard
              </NavLink>
            )}
          </nav>
        </div>
      </header>

      <style>{`
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .navbar {
          background: linear-gradient(90deg, #1d4ed8, #16a34a);
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
        }

        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 30px;
          max-width: 1400px;
          margin: 0 auto;
          min-height: 80px;
        }

        /* LOGO */
        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          transition: all 0.3s;
          flex-shrink: 0;
        }

        .logo:hover {
          transform: translateY(-2px);
        }

        .logo-img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(255,255,255,0.3);
          transition: all 0.3s;
          background: white;
          padding: 5px;
        }

        .logo:hover .logo-img {
          border-color: #f9a825;
          transform: scale(1.05);
        }

        /* BOUTON HAMBURGER */
        .hamburger {
          display: none;
          flex-direction: column;
          cursor: pointer;
          background: transparent;
          border: none;
          padding: 5px;
          z-index: 1001;
        }

        .hamburger-line {
          width: 28px;
          height: 3px;
          background: white;
          margin: 3px 0;
          transition: 0.3s;
          border-radius: 3px;
        }

        .hamburger-line.open:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }

        .hamburger-line.open:nth-child(2) {
          opacity: 0;
        }

        .hamburger-line.open:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }

        /* MENU DESKTOP */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .nav-link {
          color: white;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          transition: all 0.3s;
          padding: 8px 12px;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 8px;
          border-radius: 25px;
        }

        .nav-link i {
          font-size: 14px;
        }

        .nav-link:hover {
          color: #f9a825;
          transform: translateY(-2px);
          background: rgba(249, 168, 37, 0.1);
        }

        /* LIEN ACTIF */
        .nav-link.active {
          background: rgba(249, 168, 37, 0.2);
          color: #f9a825;
          font-weight: 600;
        }

        /* BOUTON CONNEXION */
        .login-btn {
          background: rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.3);
          padding: 8px 20px;
          border-radius: 30px;
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 14px;
          white-space: nowrap;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-left: 5px;
        }

        .login-btn:hover {
          background: #f9a825;
          color: #1a1a2e;
          border-color: #f9a825;
          transform: translateY(-2px);
        }

        /* DASHBOARD LINK */
        .dashboard-link {
          background: #f9a825;
          padding: 8px 18px !important;
          border-radius: 30px;
          color: #1a1a2e !important;
          font-weight: bold !important;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .dashboard-link:hover {
          background: #e69500;
          transform: translateY(-2px);
        }

        /* RESPONSIVE TABLETTE */
        @media (max-width: 1100px) {
          .navbar-container {
            padding: 12px 20px;
          }

          .nav-links {
            gap: 12px;
          }

          .nav-link {
            font-size: 13px;
            padding: 6px 10px;
          }

          .login-btn {
            font-size: 13px;
            padding: 6px 16px;
          }
          
          .logo-img {
            width: 55px;
            height: 55px;
          }
        }

        /* RESPONSIVE MOBILE */
        @media (max-width: 900px) {
          .hamburger {
            display: flex;
          }

          .navbar-container {
            padding: 12px 20px;
            min-height: 70px;
          }

          .logo-img {
            width: 50px;
            height: 50px;
          }

          .nav-links {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 70px);
            background: linear-gradient(135deg, #1d4ed8, #16a34a);
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            gap: 15px;
            padding: 30px 20px;
            transition: left 0.3s ease;
            z-index: 999;
            overflow-y: auto;
          }

          .nav-links.active {
            left: 0;
          }

          .nav-link, .login-btn {
            font-size: 16px;
            width: 100%;
            max-width: 280px;
            text-align: center;
            padding: 12px 20px !important;
            justify-content: center;
          }

          .nav-link i {
            font-size: 16px;
          }

          .nav-link.active {
            background: rgba(249, 168, 37, 0.3);
          }

          .login-btn {
            background: #f9a825;
            color: #1a1a2e;
            margin-top: 10px;
          }

          .dashboard-link {
            background: #f9a825;
            width: auto;
            display: inline-flex;
          }
        }

        @media (max-width: 480px) {
          .navbar-container {
            padding: 10px 15px;
            min-height: 65px;
          }

          .logo-img {
            width: 45px;
            height: 45px;
            padding: 3px;
          }

          .hamburger-line {
            width: 22px;
            height: 2px;
          }

          .nav-links {
            top: 65px;
            height: calc(100vh - 65px);
            padding: 20px 15px;
          }

          .nav-link, .login-btn {
            font-size: 15px;
            padding: 10px 16px !important;
            max-width: 260px;
          }
        }
      `}</style>
    </>
  );
}