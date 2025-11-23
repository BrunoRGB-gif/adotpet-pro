import {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from "../services/userService.js";

export const userController = {
  async register(req, res) {
    try {
      const user = await registerUser(req.body);
      res.status(201).json({ message: "Usuário criado com sucesso", data: user });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async login(req, res) {
    try {
      const result = await loginUser(req.body.email, req.body.senha);
      if (!result) {
        return res.status(401).json({ error: "Credenciais inválidas" });
      }

      // 🔑 grava na sessão
      req.session.userId = result.id;
      req.session.isAdmin = false;

      res.status(200).json({
        message: "Login realizado com sucesso",
        data: {
          id: result.id,
          nome: result.nome,
          email: result.email,
          telefone: result.telefone
        }
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getAllUsers(req, res) {
    try {
      const users = await getAllUsers();
      res.status(200).json({ data: users });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getUser(req, res) {
    try {
      const user = await getUserById(Number(req.params.id));
      if (!user) {
        return res.status(404).json({ error: "Usuário não encontrado" });
      }
      res.status(200).json({ data: user });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};




