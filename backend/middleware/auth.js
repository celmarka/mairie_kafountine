import jwt from "jsonwebtoken";

// Vérifier le token JWT
export const verifierToken = (req, res, next) => {
  const token = req.header("x-auth-token");

  if (!token) {
    return res.status(401).json({ message: "Accès refusé. Aucun token fourni." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.utilisateur = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Token invalide ou expiré." });
  }
};

// Vérifier si l'utilisateur est admin (admin ou super_admin)
export const estAdmin = (req, res, next) => {
  if (req.utilisateur && (req.utilisateur.role === "admin" || req.utilisateur.role === "super_admin")) {
    next();
  } else {
    res.status(403).json({ message: "Accès refusé. Droits administrateur requis." });
  }
};

// Vérifier si super admin uniquement
export const estSuperAdmin = (req, res, next) => {
  if (req.utilisateur && req.utilisateur.role === "super_admin") {
    next();
  } else {
    res.status(403).json({ message: "Accès refusé. Droits super administrateur requis." });
  }
};