import express from "express";
import { authController } from "../controllers/authController.js";

const router = express.Router();

function isAuthenticated(req, res, next) {
  if (!req.session?.userId) {
    return res.status(401).json({ error: "Não autorizado. Faça login primeiro." });
  }
  next();
}

// Cadastro
router.post("/register", authController.register);

// Login
router.post("/login", authController.login);

// Logout
router.post("/logout", isAuthenticated, authController.logout);

// Buscar usuário logado
router.get("/user", isAuthenticated, authController.getUser);

// Buscar usuário por ID
router.get("/user/:id", isAuthenticated, authController.getUser);

export default router;


