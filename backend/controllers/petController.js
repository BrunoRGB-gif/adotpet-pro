import { petService } from "../services/petService.js";

export const petController = {
  async createPet(req, res) {
    try {
      const petData = { ...req.body, imagem: req.file?.filename };
      const pet = await petService.createPet(petData);

      res.status(201).json({
        message: "Pet criado com sucesso",
        data: pet,
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getAllPets(req, res) {
    try {
      const filter = {};

      // Exclui os pets do próprio usuário da lista de adoção
      if (req.session?.userId) {
        filter.donoId = { not: req.session.userId };
      }

      // Filtro opcional por espécie
      if (req.query.especie) {
        filter.especie = req.query.especie;
      }

      // Filtro opcional por idade
      if (req.query.idade) {
        filter.idade = Number(req.query.idade);
      }

      // Barra de pesquisa (nome ou descrição)
      if (req.query.q) {
        filter.OR = [
          { nome: { contains: req.query.q, mode: "insensitive" } },
          { descricao: { contains: req.query.q, mode: "insensitive" } }
        ];
      }

      const pets = await petService.getAllPets(filter);
      res.status(200).json({ data: pets });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Nova rota: listar apenas os pets do usuário logado
  async getMyPets(req, res) {
    try {
      if (!req.session?.userId) {
        return res.status(401).json({ error: "Não autorizado. Faça login primeiro." });
      }

      const pets = await petService.getAllPets({ donoId: req.session.userId });
      res.status(200).json({ data: pets });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getPetById(req, res) {
    try {
      const pet = await petService.getPetById(Number(req.params.id));
      if (!pet) {
        return res.status(404).json({ error: "Pet não encontrado" });
      }
      res.status(200).json({ data: pet });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async updatePet(req, res) {
    try {
      if (!req.session?.userId) {
        return res.status(401).json({ error: "Não autorizado" });
      }

      const petId = Number(req.params.id);
      const petData = { ...req.body, imagem: req.file?.filename };

      const updatedPet = await petService.updatePet(petId, petData, req.session.userId);
      res.status(200).json({
        message: "Pet atualizado com sucesso",
        data: updatedPet,
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async deletePet(req, res) {
    try {
      if (!req.session?.userId) {
        return res.status(401).json({ error: "Não autorizado" });
      }

      const petId = Number(req.params.id);
      await petService.deletePet(petId, req.session.userId);

      res.status(200).json({ message: "Pet deletado com sucesso" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};






