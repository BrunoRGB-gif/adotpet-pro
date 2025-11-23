import { chatService } from "../services/chatService.js";

export const chatController = {
  async sendMessage(req, res) {
    try {
      const { remetenteId, destinatarioId, conteudo } = req.body;

      if (!remetenteId || !destinatarioId || !conteudo) {
        return res.status(400).json({ error: "Todos os campos são obrigatórios" });
      }

      const message = await chatService.sendMessage({ remetenteId, destinatarioId, conteudo });

      res.status(201).json({
        message: "Mensagem enviada com sucesso",
        data: message,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getMessages(req, res) {
    try {
      const { user1, user2 } = req.params;

      if (!user1 || !user2) {
        return res.status(400).json({ error: "IDs de usuário são obrigatórios" });
      }

      const messages = await chatService.getMessagesBetween(Number(user1), Number(user2));

      const sanitizedMessages = messages.map(msg => {
        const { remetente, destinatario, ...rest } = msg;
        return {
          ...rest,
          remetenteId: msg.remetenteId,
          destinatarioId: msg.destinatarioId,
        };
      });

      res.status(200).json(sanitizedMessages);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};





