import express from "express";
import multer from "multer";
import { petController } from "../controllers/petController.js";

const router = express.Router();

// Configuração do multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // pasta onde as imagens vão ser salvas
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  }
});

const upload = multer({ storage });

function isAuthenticated(req, res, next) {
  if (!req.session?.userId) {
    return res.status(401).json({ error: "Não autorizado. Faça login primeiro." });
  }
  next();
}

// Listar todos os pets (exceto os do próprio usuário)
router.get("/", petController.getAllPets);

// Listar apenas os pets do usuário logado
router.get("/meus", isAuthenticated, petController.getMyPets);

// Detalhes de um pet
router.get("/:id", petController.getPetById);

// Criar novo pet (apenas logado, com upload de imagem)
router.post("/", isAuthenticated, upload.single("imagem"), petController.createPet);

// Atualizar pet (apenas logado, com upload de imagem opcional)
router.put("/:id", isAuthenticated, upload.single("imagem"), petController.updatePet);

// Deletar pet (apenas logado)
router.delete("/:id", isAuthenticated, petController.deletePet);

export default router;




