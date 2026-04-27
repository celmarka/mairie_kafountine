import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function CV() {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const cvRef = useRef(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  // Thèmes de couleurs disponibles avec icônes
  const colorThemes = {
    professionnel: { primary: "#1a5c2e", secondary: "#f9a825", accent: "#1565c0", icon: "fas fa-briefcase" },
    elegant: { primary: "#1e293b", secondary: "#d4af37", accent: "#7c3aed", icon: "fas fa-gem" },
    moderne: { primary: "#0891b2", secondary: "#f97316", accent: "#6366f1", icon: "fas fa-rocket" },
    nature: { primary: "#2e7d32", secondary: "#ffb74d", accent: "#26a69a", icon: "fas fa-leaf" },
    classic: { primary: "#0f172a", secondary: "#475569", accent: "#334155", icon: "fas fa-star" }
  };

  const [selectedTheme, setSelectedTheme] = useState("professionnel");

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    dateNaissance: "",
    lieuNaissance: "",
    nationalite: "Sénégalaise",
    email: "",
    telephone: "",
    adresse: "",
    permis: "",
    photo: null,
    titre: "",
    resume: "",
    experiences: [{ poste: "", entreprise: "", ville: "", dateDebut: "", dateFin: "", description: "" }],
    formations: [{ diplome: "", etablissement: "", ville: "", annee: "", description: "" }],
    competences: [{ nom: "", niveau: "" }],
    langues: [{ langue: "", niveau: "" }],
    certifications: [{ nom: "", organisme: "", date: "" }],
    centresInteret: ""
  });

  const handleChange = (e, section, index) => {
    const { name, value } = e.target;
    if (section === "experiences") {
      const newExperiences = [...formData.experiences];
      newExperiences[index][name] = value;
      setFormData({ ...formData, experiences: newExperiences });
    } else if (section === "formations") {
      const newFormations = [...formData.formations];
      newFormations[index][name] = value;
      setFormData({ ...formData, formations: newFormations });
    } else if (section === "competences") {
      const newCompetences = [...formData.competences];
      newCompetences[index][name] = value;
      setFormData({ ...formData, competences: newCompetences });
    } else if (section === "langues") {
      const newLangues = [...formData.langues];
      newLangues[index][name] = value;
      setFormData({ ...formData, langues: newLangues });
    } else if (section === "certifications") {
      const newCertifications = [...formData.certifications];
      newCertifications[index][name] = value;
      setFormData({ ...formData, certifications: newCertifications });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const addItem = (section) => {
    if (section === "experiences") {
      setFormData({
        ...formData,
        experiences: [...formData.experiences, { poste: "", entreprise: "", ville: "", dateDebut: "", dateFin: "", description: "" }]
      });
    } else if (section === "formations") {
      setFormData({
        ...formData,
        formations: [...formData.formations, { diplome: "", etablissement: "", ville: "", annee: "", description: "" }]
      });
    } else if (section === "competences") {
      setFormData({
        ...formData,
        competences: [...formData.competences, { nom: "", niveau: "" }]
      });
    } else if (section === "langues") {
      setFormData({
        ...formData,
        langues: [...formData.langues, { langue: "", niveau: "" }]
      });
    } else if (section === "certifications") {
      setFormData({
        ...formData,
        certifications: [...formData.certifications, { nom: "", organisme: "", date: "" }]
      });
    }
  };

  const removeItem = (section, index) => {
    if (section === "experiences") {
      const newExperiences = formData.experiences.filter((_, i) => i !== index);
      setFormData({ ...formData, experiences: newExperiences });
    } else if (section === "formations") {
      const newFormations = formData.formations.filter((_, i) => i !== index);
      setFormData({ ...formData, formations: newFormations });
    } else if (section === "competences") {
      const newCompetences = formData.competences.filter((_, i) => i !== index);
      setFormData({ ...formData, competences: newCompetences });
    } else if (section === "langues") {
      const newLangues = formData.langues.filter((_, i) => i !== index);
      setFormData({ ...formData, langues: newLangues });
    } else if (section === "certifications") {
      const newCertifications = formData.certifications.filter((_, i) => i !== index);
      setFormData({ ...formData, certifications: newCertifications });
    }
  };

  const getThemeColors = () => colorThemes[selectedTheme];

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const element = cvRef.current;
      const canvas = await html2canvas(element, {
        scale: 3,
        backgroundColor: "#ffffff",
        logging: false,
        useCORS: true
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save(`CV_${formData.prenom}_${formData.nom}.pdf`);
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
      alert("Une erreur est survenue lors de la génération du PDF");
    }
    setIsGenerating(false);
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const theme = getThemeColors();

  return (
    <div className="cv-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

        :root {
          --primary-color: ${theme.primary};
          --secondary-color: ${theme.secondary};
          --accent-color: ${theme.accent};
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Inter', sans-serif;
        }

        .container {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .hero-cv {
          position: relative;
          background: linear-gradient(135deg, var(--primary-color), var(--primary-color), var(--secondary-color));
          color: white;
          overflow: hidden;
          padding: 80px 20px 100px;
          text-align: center;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: url('https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1920') center/cover;
          opacity: 0.1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .hero-title {
          font-size: 52px;
          font-weight: 800;
          margin-bottom: 15px;
        }

        .hero-title i {
          margin-right: 12px;
        }

        .hero-subtitle {
          font-size: 18px;
          max-width: 500px;
          margin: 0 auto;
          opacity: 0.9;
        }

        .hero-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
        }

        .progress-section {
          background: white;
          padding: 30px 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .progress-steps {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          flex-wrap: wrap;
        }

        .progress-step {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .step-number {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #e2e8f0;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .progress-step.active .step-number {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
        }

        .step-label {
          font-size: 12px;
          font-weight: 500;
          color: #64748b;
        }

        .progress-step.active .step-label {
          color: var(--primary-color);
          font-weight: 700;
        }

        .progress-line {
          width: 60px;
          height: 2px;
          background: #e2e8f0;
          margin: 0 5px 20px 5px;
        }

        .progress-line.active {
          background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        }

        .theme-selector {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .theme-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 30px;
          border: 2px solid #e2e8f0;
          background: white;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
          font-size: 13px;
        }

        .theme-btn i {
          font-size: 14px;
        }

        .theme-btn:hover {
          transform: translateY(-2px);
          border-color: var(--primary-color);
        }

        .theme-btn.active {
          border-color: var(--primary-color);
          background: var(--primary-color);
          color: white;
        }

        .form-section {
          padding: 50px 0;
          background: #f8fafc;
          min-height: 600px;
        }

        .form-wrapper {
          background: white;
          border-radius: 28px;
          padding: 45px;
          box-shadow: 0 25px 45px rgba(0,0,0,0.08);
        }

        .form-step h2 {
          font-size: 28px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 30px;
          border-left: 4px solid var(--secondary-color);
          padding-left: 15px;
        }

        .form-step h2 i {
          margin-right: 10px;
          color: var(--primary-color);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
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
          color: var(--primary-color);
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
          border-color: var(--secondary-color);
          box-shadow: 0 0 0 3px rgba(249,168,37,0.1);
        }

        .item-card {
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
          padding: 22px;
          border-radius: 18px;
          margin-bottom: 20px;
          border-left: 3px solid var(--secondary-color);
        }

        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .item-header h3 {
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
        }

        .btn-remove, .btn-remove-small {
          background: #fee2e2;
          color: #ef4444;
          border: none;
          padding: 6px 14px;
          border-radius: 25px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .btn-remove-small {
          padding: 4px 12px;
          height: 38px;
          margin-top: 28px;
        }

        .btn-add, .btn-add-small {
          background: transparent;
          border: 2px dashed var(--primary-color);
          color: var(--primary-color);
          padding: 12px 24px;
          border-radius: 40px;
          cursor: pointer;
          font-weight: 600;
          margin-bottom: 20px;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .btn-add:hover, .btn-add-small:hover {
          background: var(--primary-color);
          color: white;
        }

        .inline-item {
          margin-bottom: 15px;
        }

        .form-buttons {
          display: flex;
          justify-content: space-between;
          margin-top: 30px;
        }

        .btn-prev, .btn-next, .btn-download {
          padding: 12px 30px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .btn-prev {
          background: #e2e8f0;
          border: none;
          color: #475569;
        }

        .btn-next, .btn-download {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          border: none;
          color: white;
        }

        .btn-next:hover, .btn-download:hover, .btn-prev:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        }

        .btn-download:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .preview-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .preview-header h2 {
          font-size: 28px;
          font-weight: 700;
          color: #1e293b;
        }

        .preview-header h2 i {
          margin-right: 10px;
          color: var(--primary-color);
        }

        .photo-upload {
          display: flex;
          align-items: center;
          gap: 30px;
          margin-bottom: 35px;
          padding: 20px;
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
          border-radius: 24px;
          flex-wrap: wrap;
        }

        .photo-preview {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          overflow: hidden;
          background: linear-gradient(135deg, #e2e8f0, #cbd5e1);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid var(--primary-color);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }

        .photo-preview:hover {
          transform: scale(1.02);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }

        .photo-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .photo-placeholder {
          font-size: 48px;
          color: var(--primary-color);
        }

        .photo-actions {
          flex: 1;
        }

        .drag-drop-area {
          border: 2px dashed var(--primary-color);
          border-radius: 20px;
          padding: 25px 20px;
          text-align: center;
          background: white;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .drag-drop-area.drag-active {
          border-color: var(--secondary-color);
          background: rgba(249,168,37,0.05);
          transform: scale(1.01);
        }

        .drag-drop-area i {
          font-size: 48px;
          color: var(--primary-color);
          margin-bottom: 15px;
        }

        .drag-drop-area p {
          color: #64748b;
          font-size: 14px;
          margin-bottom: 15px;
        }

        .drag-drop-area p i {
          font-size: 14px;
          vertical-align: middle;
          margin: 0;
        }

        .file-input-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 28px;
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
          border-radius: 40px;
          cursor: pointer;
          font-weight: 600;
          font-size: 14px;
          transition: all 0.3s;
        }

        .file-input-label:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        .image-info {
          margin-top: 15px;
          font-size: 12px;
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .image-info i {
          color: var(--primary-color);
        }

        .photo-remove {
          background: #fee2e2;
          color: #dc2626;
          border: none;
          padding: 10px 20px;
          border-radius: 30px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 15px;
        }

        .photo-remove:hover {
          background: #fecaca;
          transform: translateY(-2px);
        }

        .cv-preview {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 45px;
          max-width: 800px;
          margin: 0 auto;
          box-shadow: 0 15px 35px rgba(0,0,0,0.1);
          font-family: 'Inter', sans-serif;
          line-height: 1.6;
          font-size: 14px;
        }

        .cv-header-section {
          display: flex;
          gap: 25px;
          align-items: center;
          border-bottom: 3px solid var(--secondary-color);
          padding-bottom: 25px;
          margin-bottom: 25px;
        }

        .cv-photo {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid var(--primary-color);
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .cv-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cv-header-text {
          flex: 1;
        }

        .cv-header-text h1 {
          font-size: 32px;
          font-weight: 800;
          color: var(--primary-color);
          margin-bottom: 8px;
          letter-spacing: -0.5px;
        }

        .cv-header-text h2 {
          font-size: 18px;
          color: var(--secondary-color);
          font-weight: 600;
          margin-bottom: 12px;
        }

        .cv-header-contact {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          font-size: 13px;
          color: #475569;
        }

        .cv-header-contact i {
          color: var(--primary-color);
          width: 16px;
          margin-right: 6px;
        }

        .cv-section {
          margin-bottom: 25px;
        }

        .cv-section h3 {
          font-size: 18px;
          font-weight: 700;
          color: var(--primary-color);
          border-left: 4px solid var(--secondary-color);
          padding-left: 15px;
          margin-bottom: 15px;
        }

        .cv-section h3 i {
          margin-right: 10px;
          color: var(--secondary-color);
        }

        .cv-item {
          margin-bottom: 16px;
        }

        .cv-item-header {
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 6px;
          font-size: 15px;
        }

        .cv-date {
          font-weight: 400;
          color: #94a3b8;
          font-size: 12px;
          margin-left: 12px;
        }

        .cv-location {
          font-weight: 400;
          color: #64748b;
          font-size: 12px;
        }

        .cv-description {
          color: #334155;
          font-size: 13px;
          line-height: 1.6;
          white-space: pre-line;
          margin-top: 6px;
        }

        .cv-two-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
        }

        .cv-list {
          list-style: none;
          padding-left: 0;
        }

        .cv-list li {
          padding: 8px 0;
          color: #334155;
          font-size: 13px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 5px;
          border-bottom: 1px dashed #e2e8f0;
        }

        .level-badge {
          background: #f1f5f9;
          padding: 3px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          color: var(--primary-color);
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 36px; }
          .form-wrapper { padding: 25px; }
          .form-row { grid-template-columns: 1fr; gap: 15px; }
          .progress-line { width: 30px; }
          .step-number { width: 35px; height: 35px; font-size: 14px; }
          .step-label { font-size: 10px; }
          .cv-preview { padding: 20px; }
          .cv-two-columns { grid-template-columns: 1fr; gap: 0; }
          .cv-header-section { flex-direction: column; text-align: center; }
          .cv-header-contact { justify-content: center; flex-direction: column; align-items: center; gap: 8px; }
          .form-buttons { flex-direction: column; gap: 15px; }
          .btn-prev, .btn-next, .btn-download { width: 100%; justify-content: center; }
          .photo-upload { justify-content: center; text-align: center; }
          .theme-selector { gap: 10px; }
          .theme-btn { padding: 8px 15px; font-size: 12px; }
        }
      `}</style>

      <div className="hero-cv">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title"><i className="fas fa-file-alt"></i> Générateur de CV</h1>
          <p className="hero-subtitle">Créez votre CV professionnel conforme aux normes ATS</p>
        </div>
        <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
        </svg>
      </div>

      <div className="progress-section">
        <div className="container">
          <div className="theme-selector">
            <button className={`theme-btn ${selectedTheme === "professionnel" ? "active" : ""}`} onClick={() => setSelectedTheme("professionnel")}>
              <i className="fas fa-briefcase"></i> Professionnel
            </button>
            <button className={`theme-btn ${selectedTheme === "elegant" ? "active" : ""}`} onClick={() => setSelectedTheme("elegant")}>
              <i className="fas fa-gem"></i> Élégant
            </button>
            <button className={`theme-btn ${selectedTheme === "moderne" ? "active" : ""}`} onClick={() => setSelectedTheme("moderne")}>
              <i className="fas fa-rocket"></i> Moderne
            </button>
            <button className={`theme-btn ${selectedTheme === "nature" ? "active" : ""}`} onClick={() => setSelectedTheme("nature")}>
              <i className="fas fa-leaf"></i> Nature
            </button>
            <button className={`theme-btn ${selectedTheme === "classic" ? "active" : ""}`} onClick={() => setSelectedTheme("classic")}>
              <i className="fas fa-star"></i> Classique
            </button>
          </div>
          <div className="progress-steps">
            <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
              <div className="step-number">1</div>
              <div className="step-label">Informations</div>
            </div>
            <div className={`progress-line ${step >= 2 ? 'active' : ''}`}></div>
            <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-label">Expériences</div>
            </div>
            <div className={`progress-line ${step >= 3 ? 'active' : ''}`}></div>
            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <div className="step-label">Formations</div>
            </div>
            <div className={`progress-line ${step >= 4 ? 'active' : ''}`}></div>
            <div className={`progress-step ${step >= 4 ? 'active' : ''}`}>
              <div className="step-number">4</div>
              <div className="step-label">Compétences</div>
            </div>
            <div className={`progress-line ${step >= 5 ? 'active' : ''}`}></div>
            <div className={`progress-step ${step >= 5 ? 'active' : ''}`}>
              <div className="step-number">5</div>
              <div className="step-label">Aperçu</div>
            </div>
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="container">
          <div className="form-wrapper">
            {step === 1 && (
              <div className="form-step">
                <h2><i className="fas fa-user-edit"></i> Informations personnelles</h2>
                
                <div className="photo-upload">
                  <div className="photo-preview">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Photo de profil" />
                    ) : (
                      <div className="photo-placeholder"><i className="fas fa-camera"></i></div>
                    )}
                  </div>
                  <div className="photo-actions">
                    <div 
                      className={`drag-drop-area ${dragActive ? 'drag-active' : ''}`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => document.getElementById('photoInput').click()}
                    >
                      <i className="fas fa-cloud-upload-alt"></i>
                      <p>Glissez-déposez votre photo ici ou <strong>cliquez pour parcourir</strong></p>
                      <p><i className="fas fa-info-circle"></i> Format supportés : JPG, PNG, GIF (max 5MB)</p>
                      <input 
                        type="file" 
                        id="photoInput"
                        accept="image/*" 
                        onChange={handlePhotoChange}
                        style={{ display: 'none' }}
                      />
                      <div className="file-input-label">
                        <i className="fas fa-folder-open"></i> Parcourir
                      </div>
                    </div>
                    {photoPreview && (
                      <>
                        <div className="image-info">
                          <span><i className="fas fa-check-circle"></i> Photo chargée</span>
                          <span><i className="fas fa-arrows-alt"></i> 120x120 px</span>
                        </div>
                        <button className="photo-remove" onClick={() => { setPhotoPreview(null); setPhotoFile(null); setFormData({ ...formData, photo: null }); }}>
                          <i className="fas fa-trash-alt"></i> Supprimer la photo
                        </button>
                      </>
                    )}
                  </div>
                </div>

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
                    <label><i className="fas fa-calendar"></i> Date de naissance</label>
                    <input type="text" name="dateNaissance" value={formData.dateNaissance} onChange={handleChange} placeholder="JJ/MM/AAAA" />
                  </div>
                  <div className="form-group">
                    <label><i className="fas fa-map-marker-alt"></i> Lieu de naissance</label>
                    <input type="text" name="lieuNaissance" value={formData.lieuNaissance} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label><i className="fas fa-flag"></i> Nationalité</label>
                    <input type="text" name="nationalite" value={formData.nationalite} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label><i className="fas fa-car"></i> Permis de conduire</label>
                    <input type="text" name="permis" value={formData.permis} onChange={handleChange} placeholder="B, C..." />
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
                  <label><i className="fas fa-home"></i> Adresse</label>
                  <input type="text" name="adresse" value={formData.adresse} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label><i className="fas fa-briefcase"></i> Titre professionnel</label>
                  <input type="text" name="titre" value={formData.titre} onChange={handleChange} placeholder="Ex: Développeur Web Full Stack" />
                </div>
                <div className="form-group">
                  <label><i className="fas fa-align-left"></i> Résumé professionnel</label>
                  <textarea name="resume" rows="5" value={formData.resume} onChange={handleChange} placeholder="Décrivez votre parcours et vos objectifs avec des mots-clés pertinents..."></textarea>
                </div>
                <div className="form-buttons">
                  <button className="btn-next" onClick={nextStep}>Suivant <i className="fas fa-arrow-right"></i></button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-step">
                <h2><i className="fas fa-briefcase"></i> Expériences professionnelles</h2>
                {formData.experiences.map((exp, index) => (
                  <div key={index} className="item-card">
                    <div className="item-header">
                      <h3>Expérience {index + 1}</h3>
                      {index > 0 && (
                        <button type="button" className="btn-remove" onClick={() => removeItem("experiences", index)}><i className="fas fa-trash"></i> Supprimer</button>
                      )}
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-tag"></i> Poste occupé</label>
                        <input type="text" name="poste" value={exp.poste} onChange={(e) => handleChange(e, "experiences", index)} />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-building"></i> Entreprise</label>
                        <input type="text" name="entreprise" value={exp.entreprise} onChange={(e) => handleChange(e, "experiences", index)} />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-city"></i> Ville</label>
                        <input type="text" name="ville" value={exp.ville} onChange={(e) => handleChange(e, "experiences", index)} placeholder="Dakar, Sénégal" />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-calendar-alt"></i> Date début</label>
                        <input type="text" name="dateDebut" value={exp.dateDebut} onChange={(e) => handleChange(e, "experiences", index)} placeholder="MM/AAAA" />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-calendar-check"></i> Date fin</label>
                        <input type="text" name="dateFin" value={exp.dateFin} onChange={(e) => handleChange(e, "experiences", index)} placeholder="MM/AAAA ou Présent" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label><i className="fas fa-align-left"></i> Description (Mots-clés et réalisations quantifiables)</label>
                      <textarea name="description" rows="5" value={exp.description} onChange={(e) => handleChange(e, "experiences", index)} placeholder="• Réalisation concrète avec chiffres&#10;• Utilisation de compétences spécifiques&#10;• Résultats obtenus"></textarea>
                    </div>
                  </div>
                ))}
                <button type="button" className="btn-add" onClick={() => addItem("experiences")}><i className="fas fa-plus"></i> Ajouter une expérience</button>
                <div className="form-buttons">
                  <button className="btn-prev" onClick={prevStep}><i className="fas fa-arrow-left"></i> Retour</button>
                  <button className="btn-next" onClick={nextStep}>Suivant <i className="fas fa-arrow-right"></i></button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-step">
                <h2><i className="fas fa-graduation-cap"></i> Formations</h2>
                {formData.formations.map((formation, index) => (
                  <div key={index} className="item-card">
                    <div className="item-header">
                      <h3>Formation {index + 1}</h3>
                      {index > 0 && (
                        <button type="button" className="btn-remove" onClick={() => removeItem("formations", index)}><i className="fas fa-trash"></i> Supprimer</button>
                      )}
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-certificate"></i> Diplôme / Formation</label>
                        <input type="text" name="diplome" value={formation.diplome} onChange={(e) => handleChange(e, "formations", index)} />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-university"></i> Établissement</label>
                        <input type="text" name="etablissement" value={formation.etablissement} onChange={(e) => handleChange(e, "formations", index)} />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-city"></i> Ville</label>
                        <input type="text" name="ville" value={formation.ville} onChange={(e) => handleChange(e, "formations", index)} placeholder="Dakar, Sénégal" />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-calendar"></i> Année</label>
                        <input type="text" name="annee" value={formation.annee} onChange={(e) => handleChange(e, "formations", index)} placeholder="2020-2023" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label><i className="fas fa-align-left"></i> Description</label>
                      <textarea name="description" rows="3" value={formation.description} onChange={(e) => handleChange(e, "formations", index)} placeholder="Principaux enseignements..."></textarea>
                    </div>
                  </div>
                ))}
                <button type="button" className="btn-add" onClick={() => addItem("formations")}><i className="fas fa-plus"></i> Ajouter une formation</button>
                
                <h2 style={{ marginTop: "30px" }}><i className="fas fa-certificate"></i> Certifications</h2>
                {formData.certifications.map((cert, index) => (
                  <div key={index} className="inline-item">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Certification</label>
                        <input type="text" name="nom" value={cert.nom} onChange={(e) => handleChange(e, "certifications", index)} placeholder="Ex: AWS Certified" />
                      </div>
                      <div className="form-group">
                        <label>Organisme</label>
                        <input type="text" name="organisme" value={cert.organisme} onChange={(e) => handleChange(e, "certifications", index)} />
                      </div>
                      <div className="form-group">
                        <label>Date</label>
                        <input type="text" name="date" value={cert.date} onChange={(e) => handleChange(e, "certifications", index)} placeholder="2023" />
                      </div>
                      {index > 0 && (
                        <button type="button" className="btn-remove-small" onClick={() => removeItem("certifications", index)}><i className="fas fa-trash"></i></button>
                      )}
                    </div>
                  </div>
                ))}
                <button type="button" className="btn-add-small" onClick={() => addItem("certifications")}><i className="fas fa-plus"></i> Ajouter une certification</button>

                <div className="form-buttons">
                  <button className="btn-prev" onClick={prevStep}><i className="fas fa-arrow-left"></i> Retour</button>
                  <button className="btn-next" onClick={nextStep}>Suivant <i className="fas fa-arrow-right"></i></button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="form-step">
                <h2><i className="fas fa-chart-line"></i> Compétences techniques</h2>
                {formData.competences.map((competence, index) => (
                  <div key={index} className="inline-item">
                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-code"></i> Compétence</label>
                        <input type="text" name="nom" value={competence.nom} onChange={(e) => handleChange(e, "competences", index)} placeholder="Ex: Python, Gestion de projet..." />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-star"></i> Niveau</label>
                        <select name="niveau" value={competence.niveau} onChange={(e) => handleChange(e, "competences", index)}>
                          <option value="">Sélectionner</option>
                          <option>Débutant</option>
                          <option>Intermédiaire</option>
                          <option>Avancé</option>
                          <option>Expert</option>
                        </select>
                      </div>
                      {index > 0 && (
                        <button type="button" className="btn-remove-small" onClick={() => removeItem("competences", index)}><i className="fas fa-trash"></i></button>
                      )}
                    </div>
                  </div>
                ))}
                <button type="button" className="btn-add-small" onClick={() => addItem("competences")}><i className="fas fa-plus"></i> Ajouter une compétence</button>

                <h2 style={{ marginTop: "30px" }}><i className="fas fa-language"></i> Langues</h2>
                {formData.langues.map((langue, index) => (
                  <div key={index} className="inline-item">
                    <div className="form-row">
                      <div className="form-group">
                        <label><i className="fas fa-comment"></i> Langue</label>
                        <input type="text" name="langue" value={langue.langue} onChange={(e) => handleChange(e, "langues", index)} placeholder="Ex: Français, Anglais..." />
                      </div>
                      <div className="form-group">
                        <label><i className="fas fa-star"></i> Niveau</label>
                        <select name="niveau" value={langue.niveau} onChange={(e) => handleChange(e, "langues", index)}>
                          <option value="">Sélectionner</option>
                          <option>Notions</option>
                          <option>Intermédiaire</option>
                          <option>Courant</option>
                          <option>Langue maternelle</option>
                        </select>
                      </div>
                      {index > 0 && (
                        <button type="button" className="btn-remove-small" onClick={() => removeItem("langues", index)}><i className="fas fa-trash"></i></button>
                      )}
                    </div>
                  </div>
                ))}
                <button type="button" className="btn-add-small" onClick={() => addItem("langues")}><i className="fas fa-plus"></i> Ajouter une langue</button>

                <div className="form-group" style={{ marginTop: "30px" }}>
                  <label><i className="fas fa-heart"></i> Centres d'intérêt</label>
                  <textarea name="centresInteret" rows="4" value={formData.centresInteret} onChange={handleChange} placeholder="Sport, lecture, voyage, bénévolat..."></textarea>
                </div>

                <div className="form-buttons">
                  <button className="btn-prev" onClick={prevStep}><i className="fas fa-arrow-left"></i> Retour</button>
                  <button className="btn-next" onClick={nextStep}>Voir l'aperçu <i className="fas fa-eye"></i></button>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="preview-step">
                <div className="preview-header">
                  <h2><i className="fas fa-eye"></i> Aperçu de votre CV</h2>
                  <p>Vérifiez les informations et téléchargez votre CV en PDF</p>
                </div>
                
                <div className="cv-preview" ref={cvRef}>
                  <div className="cv-header-section">
                    {formData.photo && (
                      <div className="cv-photo">
                        <img src={formData.photo} alt="Photo de profil" />
                      </div>
                    )}
                    <div className="cv-header-text">
                      <h1>{formData.prenom} {formData.nom}</h1>
                      {formData.titre && <h2>{formData.titre}</h2>}
                      <div className="cv-header-contact">
                        {formData.email && <span><i className="fas fa-envelope"></i> {formData.email}</span>}
                        {formData.telephone && <span><i className="fas fa-phone"></i> {formData.telephone}</span>}
                        {formData.adresse && <span><i className="fas fa-map-marker-alt"></i> {formData.adresse}</span>}
                        {formData.permis && <span><i className="fas fa-car"></i> Permis {formData.permis}</span>}
                      </div>
                    </div>
                  </div>

                  {formData.resume && (
                    <div className="cv-section">
                      <h3><i className="fas fa-user-tie"></i> Profil professionnel</h3>
                      <p>{formData.resume}</p>
                    </div>
                  )}

                  {formData.experiences.some(e => e.poste || e.entreprise) && (
                    <div className="cv-section">
                      <h3><i className="fas fa-briefcase"></i> Expériences professionnelles</h3>
                      {formData.experiences.map((exp, idx) => (
                        (exp.poste || exp.entreprise) && (
                          <div key={idx} className="cv-item">
                            <div className="cv-item-header">
                              <strong>{exp.poste}</strong> - {exp.entreprise}
                              {exp.ville && <span className="cv-location">, {exp.ville}</span>}
                              <span className="cv-date">{exp.dateDebut} - {exp.dateFin}</span>
                            </div>
                            {exp.description && <p className="cv-description">{exp.description}</p>}
                          </div>
                        )
                      ))}
                    </div>
                  )}

                  {formData.formations.some(f => f.diplome || f.etablissement) && (
                    <div className="cv-section">
                      <h3><i className="fas fa-graduation-cap"></i> Formations</h3>
                      {formData.formations.map((formation, idx) => (
                        (formation.diplome || formation.etablissement) && (
                          <div key={idx} className="cv-item">
                            <div className="cv-item-header">
                              <strong>{formation.diplome}</strong> - {formation.etablissement}
                              {formation.ville && <span className="cv-location">, {formation.ville}</span>}
                              <span className="cv-date">{formation.annee}</span>
                            </div>
                            {formation.description && <p>{formation.description}</p>}
                          </div>
                        )
                      ))}
                    </div>
                  )}

                  {formData.certifications.some(c => c.nom) && (
                    <div className="cv-section">
                      <h3><i className="fas fa-certificate"></i> Certifications</h3>
                      <ul className="cv-list">
                        {formData.certifications.map((cert, idx) => cert.nom && (
                          <li key={idx}>
                            <strong>{cert.nom}</strong> - {cert.organisme}
                            {cert.date && <span className="cv-date">{cert.date}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="cv-two-columns">
                    <div className="cv-col">
                      {formData.competences.some(c => c.nom) && (
                        <div className="cv-section">
                          <h3><i className="fas fa-chart-line"></i> Compétences</h3>
                          <ul className="cv-list">
                            {formData.competences.map((c, idx) => c.nom && (
                              <li key={idx}>{c.nom} {c.niveau && <span className="level-badge">{c.niveau}</span>}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <div className="cv-col">
                      {formData.langues.some(l => l.langue) && (
                        <div className="cv-section">
                          <h3><i className="fas fa-language"></i> Langues</h3>
                          <ul className="cv-list">
                            {formData.langues.map((l, idx) => l.langue && (
                              <li key={idx}>{l.langue} {l.niveau && <span className="level-badge">{l.niveau}</span>}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {formData.centresInteret && (
                    <div className="cv-section">
                      <h3><i className="fas fa-heart"></i> Centres d'intérêt</h3>
                      <p>{formData.centresInteret}</p>
                    </div>
                  )}
                </div>

                <div className="form-buttons">
                  <button className="btn-prev" onClick={prevStep}><i className="fas fa-arrow-left"></i> Modifier</button>
                  <button className="btn-download" onClick={generatePDF} disabled={isGenerating}>
                    {isGenerating ? <><i className="fas fa-spinner fa-spin"></i> Génération en cours...</> : <><i className="fas fa-download"></i> Télécharger en PDF</>}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}