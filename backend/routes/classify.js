import express from "express";
import multer from "multer";
import { classifyImage } from "../controllers/classifyController.js";

const router = express.Router();

// Configuración de Multer para guardar imágenes temporalmente
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/", upload.single("image"), classifyImage);

export default router;