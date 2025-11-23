import express from "express";
import { userController } from "../controllers/userController.js";

const router = express.Router();

function isAuthenticated(req, res, next) {
  if (!req.session?.userId) {
    return res.status(401).json({ error: "Não autorizado. Faça login primeiro." });
  }
  next();
}

function isAdmin(req, res, next) {
  if (req.session?.isAdmin) {
    return next();
  }
  return res.status(403).json({ error: "Acesso restrito a administradores." });
}

// Cadastro
router.post("/register", userController.register);

// Login
router.post("/login", userController.login);

// Listar todos os usuários (restrito a admin)
router.get("/", isAuthenticated, isAdmin, userController.getAllUsers);

// Buscar usuário por ID
router.get("/:id", isAuthenticated, userController.getUser);

export default router;
