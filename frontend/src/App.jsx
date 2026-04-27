import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Commune from "./pages/Commune";
import Projets from "./pages/Projets";
import Actualites from "./pages/Actualites";
import Services from "./pages/Services";
import Stages from "./pages/Stages";
import CV from "./pages/CV";
import Galerie from "./pages/Galerie";
import Contact from "./pages/Contact";
 import AdminLogin from "./pages/AdminLogin";
import DashboardAdmin from "./pages/DashboardAdmin";
import Footer from "./components/Layout/Footer";
import BackToTop from "./components/UI/BackToTop";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/commune" element={<Commune />} />
            <Route path="/projets" element={<Projets />} />
            <Route path="/actualites" element={<Actualites />} />
            <Route path="/services" element={<Services />} />
            <Route path="/stages" element={<Stages />} />
            <Route path="/cv" element={<CV />} />
            <Route path="/galerie" element={<Galerie />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/adminlogin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<DashboardAdmin />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}

export default App;