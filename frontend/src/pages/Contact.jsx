import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Envoi du formulaire de contact
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      await api.post("/messages", formData);
      setSubmitted(true);
      setFormData({
        nom: "", prenom: "", email: "", telephone: "", sujet: "", message: ""
      });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError(err.response?.data?.message || "Une erreur est survenue. Veuillez réessayer.");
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

  const infoContact = [
    { icon: "fas fa-map-marker-alt", title: "Adresse", details: ["Mairie de Kafountine", "BP 01, Kafountine", "Sénégal"] },
    { icon: "fas fa-phone-alt", title: "Téléphone", details: ["+221 33 123 45 67", "+221 77 123 45 67"] },
    { icon: "fas fa-envelope", title: "Email", details: ["contact@kafountine.sn", "secretariat@kafountine.sn"] },
    { icon: "fas fa-clock", title: "Horaires", details: ["Lundi - Jeudi: 8h - 16h", "Vendredi: 8h - 13h", "Samedi - Dimanche: Fermé"] }
  ];

  const sujets = [
    "Demande d'information",
    "Renseignement administratif",
    "Proposition / Suggestion",
    "Réclamation",
    "Demande de stage",
    "Autre"
  ];

  return (
    <div className="contact-container">
      <div className="hero-contact">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? 'animate-fade-in' : ''}`}>
            <i className="fas fa-envelope-open-text"></i> Nous contacter
          </h1>
          <p className={`hero-subtitle ${isVisible ? 'animate-slide-up' : ''}`}>
            Une question ? Une suggestion ? N'hésitez pas à nous écrire
          </p>
        </div>
        <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
        </svg>
      </div>

      <div className="info-section">
        <div className="container">
          <div className="info-grid">
            {infoContact.map((info, index) => (
              <div key={index} className={`info-card ${isVisible ? 'fade-in-up' : ''}`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="info-icon">
                  <i className={info.icon}></i>
                </div>
                <h3>{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i}>{detail}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="container">
          <div className="form-wrapper">
            <div className="form-container">
              <h2><i className="fas fa-paper-plane"></i> Envoyez-nous un message</h2>
              <p>Remplissez le formulaire ci-dessous, nous vous répondrons dans les plus brefs délais.</p>
              
              {error && (
                <div className="error-message">
                  <i className="fas fa-exclamation-circle"></i> {error}
                </div>
              )}
              
              {submitted ? (
                <div className="success-message">
                  <div className="success-icon"><i className="fas fa-check-circle"></i></div>
                  <h3>Message envoyé !</h3>
                  <p>Nous vous remercions pour votre message. Nous vous répondrons sous 48h.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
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
                      <label><i className="fas fa-phone"></i> Téléphone</label>
                      <input type="tel" name="telephone" value={formData.telephone} onChange={handleChange} />
                    </div>
                  </div>

                  <div className="form-group">
                    <label><i className="fas fa-tag"></i> Sujet *</label>
                    <select name="sujet" value={formData.sujet} onChange={handleChange} required>
                      <option value="">Sélectionnez un sujet</option>
                      {sujets.map((s, i) => (
                        <option key={i} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label><i className="fas fa-comment"></i> Message *</label>
                    <textarea name="message" rows="5" value={formData.message} onChange={handleChange} placeholder="Votre message..." required></textarea>
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? <><i className="fas fa-spinner fa-spin"></i> Envoi en cours...</> : <><i className="fas fa-paper-plane"></i> Envoyer le message</>}
                  </button>
                </form>
              )}
            </div>

            <div className="map-container">
              <h2><i className="fas fa-map-marker-alt"></i> Nous trouver</h2>
              <div className="map-wrapper">
                <iframe
                  title="Carte de Kafountine"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.6938331169385!2d-16.742783225846225!3d12.927389015847869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xedd4d93ee843cc7%3A0xbf3c18fd987d8fac!2sMairie%20de%20la%20communaut%C3%A9%20rurale%20de%20Kafountine!5e0!3m2!1sfr!2ssn!4v1777282919008!5m2!1sfr!2ssn"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="map-actions">
                <a href="https://maps.google.com/?q=Mairie+de+la+communauté+rurale+de+Kafountine" target="_blank" rel="noopener noreferrer" className="map-link">
                  <i className="fas fa-external-link-alt"></i> Ouvrir dans Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2><i className="fas fa-newspaper"></i> Newsletter</h2>
              <p>Inscrivez-vous pour recevoir nos actualités et nos événements</p>
            </div>
            <form onSubmit={handleNewsletter} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Votre adresse email" 
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" disabled={newsletterLoading}>
                {newsletterLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-paper-plane"></i>}
                S'abonner
              </button>
            </form>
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
          </div>
        </div>
      </div>

      <div className="faq-section">
        <div className="container">
          <div className="faq-header">
            <h2><i className="fas fa-question-circle"></i> Questions fréquentes</h2>
            <p>Trouvez rapidement une réponse à vos questions</p>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <div className="faq-question"><i className="fas fa-clock"></i> Quels sont les horaires d'ouverture de la mairie ?</div>
              <div className="faq-answer">La mairie est ouverte du lundi au jeudi de 8h à 16h et le vendredi de 8h à 13h. Fermée le samedi et dimanche.</div>
            </div>
            <div className="faq-item">
              <div className="faq-question"><i className="fas fa-file-alt"></i> Comment obtenir un acte de naissance ?</div>
              <div className="faq-answer">Rendez-vous au guichet de l'état civil avec votre pièce d'identité. Le délai est de 3 à 5 jours ouvrables.</div>
            </div>
            <div className="faq-item">
              <div className="faq-question"><i className="fas fa-laptop"></i> Puis-je effectuer des démarches en ligne ?</div>
              <div className="faq-answer">Oui, certaines démarches sont disponibles via notre site. Consultez la rubrique "Services".</div>
            </div>
            <div className="faq-item">
              <div className="faq-question"><i className="fas fa-headset"></i> Comment contacter le service technique ?</div>
              <div className="faq-answer">Appelez le +221 33 123 45 67 ou envoyez un email à technique@kafountine.sn</div>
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

        .hero-contact {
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
          background: url('https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?w=1920') center/cover;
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
          margin-right: 12px;
        }

        .hero-subtitle {
          font-size: 28px;
          font-weight: bold;
          max-width: 500px;
          margin: 0 auto;
          opacity: 0.9;
          color: orange;
        }

        .hero-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
        }

        .info-section {
          padding: 70px 0;
          background: #f8fafc;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 30px;
        }

        .info-card {
          background: white;
          padding: 30px;
          border-radius: 24px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
          transition: all 0.3s;
          opacity: 0;
          transform: translateY(30px);
        }

        .info-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 35px rgba(0,0,0,0.12);
        }

        .info-card.fade-in-up {
          animation: fadeInUp 0.6s forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .info-icon {
          font-size: 48px;
          color: #2d7a4a;
          margin-bottom: 18px;
        }

        .info-card h3 {
          font-size: 20px;
          font-weight: 700;
          color: #1a5c2e;
          margin-bottom: 15px;
        }

        .info-card p {
          color: #64748b;
          font-size: 14px;
          margin-bottom: 5px;
        }

        .form-section {
          padding: 70px 0;
          background: white;
        }

        .form-wrapper {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
        }

        .form-container h2 {
          font-size: 30px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 12px;
        }

        .form-container h2 i {
          color: #2d7a4a;
          margin-right: 10px;
        }

        .form-container > p {
          color: #64748b;
          margin-bottom: 30px;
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

        .contact-form {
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

        .submit-btn {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          color: white;
          border: none;
          padding: 15px;
          border-radius: 14px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 10px;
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
          padding: 50px 25px;
          background: #f0fdf4;
          border-radius: 20px;
        }

        .success-icon {
          font-size: 72px;
          color: #059669;
          margin-bottom: 20px;
        }

        .success-message h3 {
          font-size: 24px;
          font-weight: 700;
          color: #059669;
          margin-bottom: 12px;
        }

        .success-message p {
          color: #64748b;
        }

        .map-container h2 {
          font-size: 30px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 22px;
        }

        .map-container h2 i {
          color: #2d7a4a;
          margin-right: 10px;
        }

        .map-wrapper {
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
          margin-bottom: 18px;
        }

        .map-wrapper iframe {
          width: 100%;
          height: 350px;
          border: none;
        }

        .map-actions {
          text-align: center;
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

        .newsletter-section {
          background: linear-gradient(135deg, #0f172a, #1e293b);
          padding: 70px 0;
        }

        .newsletter-content {
          text-align: center;
        }

        .newsletter-text h2 {
          font-size: 32px;
          font-weight: 700;
          color: white;
          margin-bottom: 12px;
        }

        .newsletter-text h2 i {
          color: #f9a825;
          margin-right: 10px;
        }

        .newsletter-text p {
          color: #94a3b8;
          margin-bottom: 30px;
        }

        .newsletter-form {
          display: flex;
          justify-align: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .newsletter-form input {
          padding: 14px 24px;
          width: 320px;
          border: none;
          border-radius: 50px;
          font-size: 15px;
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

        .newsletter-form button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        .newsletter-form button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .newsletter-error {
          margin-top: 18px;
          color: #ef4444;
          font-weight: 600;
          font-size: 13px;
        }

        .newsletter-success {
          margin-top: 18px;
          color: #22c55e;
          font-weight: 600;
        }

        .faq-section {
          padding: 70px 0;
          background: #f8fafc;
        }

        .faq-header {
          text-align: center;
          margin-bottom: 45px;
        }

        .faq-header h2 {
          font-size: 34px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 12px;
        }

        .faq-header h2 i {
          color: #2d7a4a;
          margin-right: 10px;
        }

        .faq-header p {
          color: #64748b;
        }

        .faq-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 25px;
        }

        .faq-item {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          transition: all 0.3s;
        }

        .faq-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
        }

        .faq-question {
          padding: 20px;
          font-weight: 700;
          color: #1e293b;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .faq-question i {
          color: #2d7a4a;
          width: 24px;
        }

        .faq-answer {
          padding: 20px;
          color: #64748b;
          line-height: 1.6;
          font-size: 14px;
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
          .form-wrapper { gap: 40px; }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 36px; }
          .hero-subtitle { font-size: 16px; }
          .form-wrapper { grid-template-columns: 1fr; gap: 45px; }
          .form-row { grid-template-columns: 1fr; gap: 18px; }
          .info-grid { grid-template-columns: 1fr; }
          .faq-grid { grid-template-columns: 1fr; }
          .newsletter-form { flex-direction: column; align-items: center; }
          .newsletter-form input { width: 100%; max-width: 320px; }
          .map-wrapper iframe { height: 280px; }
        }

        @media (max-width: 480px) {
          .hero-title { font-size: 28px; }
          .form-container h2 { font-size: 24px; }
          .map-container h2 { font-size: 24px; }
          .faq-header h2 { font-size: 26px; }
        }
      `}</style>
    </div>
  );
}