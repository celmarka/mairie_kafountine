import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration du stockage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = "uploads";
    if (file.fieldname === "cv") folder = "uploads/cvs";
    if (file.fieldname === "lettreMotivation") folder = "uploads/lettres";
    if (file.fieldname === "convention") folder = "uploads/conventions";
    cb(null, path.join(__dirname, "..", folder));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const prefix = file.fieldname === "cv" ? "CV" : 
                   file.fieldname === "lettreMotivation" ? "LM" : "CONV";
    const extension = path.extname(file.originalname);
    cb(null, `${prefix}-${uniqueSuffix}${extension}`);
  },
});

// Filtrer les types de fichiers (PDF, DOC, DOCX)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /pdf|doc|docx|jpg|jpeg|png/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    cb(null, true);
  } else {
    cb(new Error("Format de fichier non autorisé (PDF, DOC, DOCX, JPG, PNG)"));
  }
};

const uploadCandidature = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: fileFilter,
});

export default uploadCandidature;