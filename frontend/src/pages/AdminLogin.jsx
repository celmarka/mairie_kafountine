import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import kafountineBg from '../assets/kafountine.jpg';
import logo from '../assets/logo.png';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await api.post('/auth/login', {
        email,
        motDePasse: password
      });
      
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.utilisateur));
      
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-bg"></div>
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <img src={logo} alt="Logo Kafountine" className="logo-img" />
          </div>
          <h1>Mairie de Kafountine</h1>
          <p>Espace administrateur</p>
        </div>

        {error && (
          <div className="error-message">
            <i className="fas fa-exclamation-circle"></i> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <i className="fas fa-envelope"></i>
            <input
              type="email"
              placeholder="Adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <i className="fas fa-lock"></i>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button 
              type="button" 
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
            </button>
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <><i className="fas fa-spinner fa-spin"></i> Connexion en cours...</>
            ) : (
              <><i className="fas fa-key"></i> Se connecter</>
            )}
          </button>
        </form>

        <div className="login-footer">
          <Link to="/">← Retour au site</Link>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Poppins', sans-serif;
          padding: 20px;
          position: relative;
          overflow: hidden;
        }

        /* Image de fond floutée */
        .login-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url(${kafountineBg});
          background-size: cover;
          background-position: center;
          filter: blur(8px);
          transform: scale(1.05);
          z-index: 0;
        }

        /* Overlay sombre pour améliorer la lisibilité */
        .login-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.4);
          z-index: 1;
        }

        .login-card {
          background: white;
          border-radius: 28px;
          padding: 45px 40px;
          width: 100%;
          max-width: 450px;
          box-shadow: 0 25px 50px rgba(0,0,0,0.3);
          animation: fadeInUp 0.6s ease;
          position: relative;
          z-index: 2;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-header {
          text-align: center;
          margin-bottom: 35px;
        }

        .login-logo {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }

        .logo-img {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #f9a825;
          background: white;
          padding: 5px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }

        .login-header h1 {
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .login-header p {
          font-size: 14px;
          color: #64748b;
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

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-group {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-group i:first-child {
          position: absolute;
          left: 15px;
          color: #94a3b8;
          font-size: 16px;
          z-index: 1;
        }

        .input-group input {
          width: 100%;
          padding: 14px 15px 14px 45px;
          border: 2px solid #e2e8f0;
          border-radius: 14px;
          font-size: 14px;
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s;
        }

        .input-group input:focus {
          outline: none;
          border-color: #2d7a4a;
          box-shadow: 0 0 0 3px rgba(45,122,74,0.1);
        }

        .toggle-password {
          position: absolute;
          right: 15px;
          background: none;
          border: none;
          cursor: pointer;
          color: #94a3b8;
          font-size: 16px;
        }

        .login-btn {
          background: linear-gradient(135deg, #1a5c2e, #2d7a4a);
          color: white;
          border: none;
          padding: 14px;
          border-radius: 14px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-family: 'Poppins', sans-serif;
        }

        .login-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }

        .login-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .login-footer {
          text-align: center;
          margin-top: 25px;
        }

        .login-footer a {
          color: #2d7a4a;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .login-footer a:hover {
          color: #1a5c2e;
          transform: translateX(-3px);
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 35px 25px;
          }
          .login-header h1 {
            font-size: 22px;
          }
          .logo-img {
            width: 65px;
            height: 65px;
          }
        }
      `}</style>
    </div>
  );
}