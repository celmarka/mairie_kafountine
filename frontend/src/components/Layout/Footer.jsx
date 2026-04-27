import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import logo from '../../assets/logo.png';

export default function Footer() {
  const [status, setStatus] = useState({
    isOpen: false,
    message: "",
    nextOpen: ""
  });

  useEffect(() => {
    const checkMairieStatus = () => {
      const now = new Date();
      const day = now.getDay();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const currentTime = hours + minutes / 60;

      const mondayToThursday = { open: 8, close: 16 };
      const friday = { open: 8, close: 13 };
      const closedDays = [0, 6];

      if (closedDays.includes(day)) {
        let nextDay = day + 1;
        let daysToAdd = 1;
        while (closedDays.includes(nextDay % 7)) {
          nextDay++;
          daysToAdd++;
        }
        
        const nextOpenDate = new Date(now);
        nextOpenDate.setDate(now.getDate() + daysToAdd);
        nextOpenDate.setHours(8, 0, 0);
        
        const hoursUntil = Math.ceil((nextOpenDate - now) / (1000 * 60 * 60));
        
        setStatus({
          isOpen: false,
          message: "Fermé",
          nextOpen: `Ouvre ${nextOpenDate.toLocaleDateString('fr-FR', { weekday: 'long' })} à 8h (dans ${hoursUntil}h)`
        });
        return;
      }

      let schedule;
      if (day === 5) {
        schedule = friday;
      } else {
        schedule = mondayToThursday;
      }

      const isCurrentlyOpen = currentTime >= schedule.open && currentTime < schedule.close;

      if (isCurrentlyOpen) {
        const closeHour = schedule.close;
        const remainingHours = closeHour - currentTime;
        const remainingMinutes = Math.round((remainingHours % 1) * 60);
        const remainingHoursInt = Math.floor(remainingHours);
        
        let remainingText = "";
        if (remainingHoursInt > 0 && remainingMinutes > 0) {
          remainingText = `Ferme dans ${remainingHoursInt}h${remainingMinutes}`;
        } else if (remainingHoursInt > 0) {
          remainingText = `Ferme dans ${remainingHoursInt}h`;
        } else if (remainingMinutes > 0) {
          remainingText = `Ferme dans ${remainingMinutes}min`;
        } else {
          remainingText = `Ferme maintenant`;
        }
        
        setStatus({
          isOpen: true,
          message: "Ouvert",
          nextOpen: remainingText
        });
      } else {
        let nextOpenDate = new Date(now);
        
        if (currentTime < schedule.open) {
          nextOpenDate.setHours(schedule.open, 0, 0);
          const hoursUntil = Math.ceil((nextOpenDate - now) / (1000 * 60 * 60));
          setStatus({
            isOpen: false,
            message: "Fermé",
            nextOpen: `Ouvre dans ${hoursUntil}h`
          });
        } else {
          let daysToAdd = 1;
          let nextDayOfWeek = (day + 1) % 7;
          while (closedDays.includes(nextDayOfWeek)) {
            daysToAdd++;
            nextDayOfWeek = (nextDayOfWeek + 1) % 7;
          }
          
          const nextSchedule = nextDayOfWeek === 5 ? friday : mondayToThursday;
          nextOpenDate.setDate(now.getDate() + daysToAdd);
          nextOpenDate.setHours(nextSchedule.open, 0, 0);
          
          const hoursUntil = Math.ceil((nextOpenDate - now) / (1000 * 60 * 60));
          const dayName = nextOpenDate.toLocaleDateString('fr-FR', { weekday: 'long' });
          
          setStatus({
            isOpen: false,
            message: "Fermé",
            nextOpen: `Ouvre ${dayName} à ${nextSchedule.open}h (dans ${hoursUntil}h)`
          });
        }
      }
    };

    checkMairieStatus();
    const interval = setInterval(checkMairieStatus, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          {/* COLONNE 1 - LOGO + INFOS */}
          <div className="footer-col">
            <div className="footer-logo">
              <img src={logo} alt="Logo Kafountine" className="footer-logo-img" />
              <h3>Mairie de Kafountine</h3>
            </div>
            <p>
              Ensemble, construisons l'avenir de notre commune. 
              La mairie s'engage pour le développement et le bien-être de tous.
            </p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-facebook-f"></i></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-twitter"></i></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-instagram"></i></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          {/* COLONNE 2 - LIENS RAPIDES */}
          <div className="footer-col">
            <h3>Liens rapides</h3>
            <ul>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/commune">La Commune</Link></li>
              <li><Link to="/projets">Projets</Link></li>
              <li><Link to="/services">Services administratifs</Link></li>
              <li><Link to="/actualites">Actualités</Link></li>
              <li><Link to="/galerie">Galerie</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* COLONNE 3 - CONTACT + STATUT */}
          <div className="footer-col">
            <h3>Nous contacter</h3>
            <div className="contact-info">
              <p><i className="fas fa-map-marker-alt"></i> BP 01, Kafountine, Sénégal</p>
              <p><i className="fas fa-phone-alt"></i> +221 33 123 45 67</p>
              <p><i className="fas fa-envelope"></i> contact@kafountine.sn</p>
              <p><i className="fas fa-clock"></i> Lun-Jeu: 8h-16h | Ven: 8h-13h</p>
            </div>
            
            {/* STATUT EN TEMPS RÉEL */}
            <div className={`status-card ${status.isOpen ? 'status-open' : 'status-closed'}`}>
              <div className="status-header">
                <i className={`fas ${status.isOpen ? 'fa-door-open' : 'fa-door-closed'}`}></i>
                <span className="status-badge">{status.message}</span>
              </div>
              <p className="status-info">
                <i className="fas fa-hourglass-half"></i> {status.nextOpen}
              </p>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          <p>&copy; 2026 Mairie de Kafountine - Tous droits réservés</p>
          <p className="footer-links-bottom">
            <Link to="#">celmarka</Link> | 
            <Link to="#">design</Link>
          </p>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

        .footer {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: #e2e8f0;
          margin-top: auto;
          font-family: 'Poppins', sans-serif;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 20px 40px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 45px;
        }

        /* LOGO DANS LE FOOTER */
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .footer-logo-img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(249, 168, 37, 0.5);
          background: white;
          padding: 4px;
        }

        .footer-logo h3 {
          color: #f9a825;
          font-size: 20px;
          font-weight: 700;
          margin: 0;
        }

        .footer-col h3 {
          color: #f9a825;
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 22px;
          position: relative;
          padding-bottom: 12px;
        }

        .footer-col h3::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 50px;
          height: 3px;
          background: linear-gradient(90deg, #f9a825, #16a34a);
          border-radius: 3px;
        }

        .footer-col p {
          line-height: 1.7;
          margin-bottom: 22px;
          font-size: 14px;
          color: #cbd5e1;
        }

        .footer-col ul {
          list-style: none;
          padding: 0;
        }

        .footer-col ul li {
          margin-bottom: 12px;
        }

        .footer-col ul li a {
          color: #cbd5e1;
          text-decoration: none;
          transition: all 0.3s;
          display: inline-block;
          font-size: 14px;
        }

        .footer-col ul li a:hover {
          color: #f9a825;
          padding-left: 6px;
        }

        .contact-info p {
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          color: #cbd5e1;
        }

        .contact-info p i {
          width: 20px;
          color: #f9a825;
        }

        /* STATUT CARD */
        .status-card {
          margin-top: 20px;
          padding: 15px;
          border-radius: 12px;
          transition: all 0.3s;
        }

        .status-open {
          background: rgba(34, 197, 94, 0.15);
          border: 1px solid rgba(34, 197, 94, 0.3);
        }

        .status-closed {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .status-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }

        .status-header i {
          font-size: 20px;
        }

        .status-open .status-header i {
          color: #22c55e;
        }

        .status-closed .status-header i {
          color: #ef4444;
        }

        .status-badge {
          font-weight: 700;
          font-size: 16px;
        }

        .status-open .status-badge {
          color: #22c55e;
        }

        .status-closed .status-badge {
          color: #ef4444;
        }

        .status-info {
          font-size: 12px;
          color: #cbd5e1;
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0;
        }

        .status-info i {
          color: #f9a825;
        }

        .social-links {
          display: flex;
          gap: 15px;
          margin-top: 25px;
        }

        .social-icon {
          width: 42px;
          height: 42px;
          background: rgba(255,255,255,0.08);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          font-size: 20px;
          transition: all 0.3s;
          color: white;
        }

        .social-icon:hover {
          background: #f9a825;
          transform: translateY(-4px);
          color: #1a1a2e;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.08);
          padding: 25px 20px;
          text-align: center;
          font-size: 13px;
        }

        .footer-links-bottom {
          margin-top: 10px;
        }

        .footer-links-bottom a {
          color: #cbd5e1;
          text-decoration: none;
          margin: 0 12px;
          transition: color 0.3s;
          font-size: 13px;
        }

        .footer-links-bottom a:hover {
          color: #f9a825;
        }

        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 35px;
            padding: 45px 20px 35px;
          }

          .footer-logo {
            justify-content: center;
          }

          .footer-col h3::after {
            left: 50%;
            transform: translateX(-50%);
          }

          .footer-col h3 {
            justify-content: center;
          }

          .social-links {
            justify-content: center;
          }

          .contact-info p {
            justify-content: center;
          }

          .status-header {
            justify-content: center;
          }

          .status-info {
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}