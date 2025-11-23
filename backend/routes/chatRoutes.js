import express from "express";
import { chatController } from "../controllers/chatController.js";

const router = express.Router();

function isAuthenticated(req, res, next) {
  if (!req.session?.userId) {
    return res.status(401).json({ error: "Não autorizado. Faça login primeiro." });
  }
  next();
}

// Enviar mensagem (apenas logado)
router.post("/", isAuthenticated, chatController.sendMessage);

// Buscar mensagens entre dois usuários (apenas logado)
router.get("/:user1/:user2", isAuthenticated, chatController.getMessages);

export default router;

