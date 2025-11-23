import * as userService from "../services/userService.js";

export const authController = {
  async register(req, res) {
    try {
      const user = await userService.registerUser(req.body);

      // Remover senha antes de enviar
      const { senha, ...userWithoutPassword } = user;

      res.status(201).json({
        message: "Usuário criado com sucesso",
        data: userWithoutPassword,
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async login(req, res) {
    try {
      const user = await userService.loginUser(req.body.email, req.body.senha);
      if (!user) {
        return res.status(401).json({ error: "Credenciais inválidas" });
      }

      // Salvar ID do usuário na sessão
      req.session.userId = user.id;

      // Remover senha antes de enviar
      const { senha, ...userWithoutPassword } = user;

      res.status(200).json({
        message: "Login realizado com sucesso",
        data: userWithoutPassword,
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  logout(req, res) {
    req.session.destroy(err => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(200).json({ message: "Logout feito com sucesso" });
    });
  },

  async getUser(req, res) {
    try {
      const userId = req.params.id || req.session.userId;
      if (!userId) return res.status(400).json({ error: "ID do usuário não fornecido" });

      const user = await userService.getUserById(userId);
      if (!user) return res.status(404).json({ error: "Usuário não encontrado" });

      // Remover senha antes de enviar
      const { senha, ...userWithoutPassword } = user;

      res.status(200).json(userWithoutPassword);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

