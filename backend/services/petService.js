import { PetRepository } from "../repositories/petRepository.js";

export const petService = {
  async getAllPets(filter = {}) {
    const pets = await PetRepository.findAllPets(filter);
    return pets;
  },

  async getPetById(id) {
    if (!id) throw new Error("ID do pet é obrigatório.");

    const pet = await PetRepository.findPetById(Number(id));
    if (!pet) throw new Error("Pet não encontrado.");

    return pet;
  },

  async createPet(petData) {
    // exige nome, especie e donoId
    if (!petData.nome || !petData.especie || !petData.donoId) {
      throw new Error("Nome, espécie e donoId são obrigatórios!");
    }

    const pet = await PetRepository.createPet({
      nome: petData.nome,
      especie: petData.especie,
      idade: petData.idade ? Number(petData.idade) : null,
      descricao: petData.descricao || null,
      imagem: petData.imagem || null,
      dono: {
        connect: { id: Number(petData.donoId) }
      }
    });

    return pet;
  },

  async updatePet(id, petData, userId) {
    if (!id) throw new Error("ID do pet é obrigatório.");
    if (!userId) throw new Error("Usuário não autorizado.");

    // Verifica se o pet pertence ao usuário
    const pet = await PetRepository.findPetById(id);
    if (!pet) throw new Error("Pet não encontrado.");
    if (pet.donoId !== userId) {
      throw new Error("Você não tem permissão para editar este pet.");
    }

    const updatedPet = await PetRepository.updatePet(Number(id), {
      ...petData,
      idade: petData.idade ? Number(petData.idade) : pet.idade,
    });

    if (!updatedPet) throw new Error("Não foi possível atualizar o pet.");
    return updatedPet;
  },

  async deletePet(id, userId) {
    if (!id) throw new Error("ID do pet é obrigatório.");
    if (!userId) throw new Error("Usuário não autorizado.");

    // Verifica se o pet pertence ao usuário
    const pet = await PetRepository.findPetById(id);
    if (!pet) throw new Error("Pet não encontrado.");
    if (pet.donoId !== userId) {
      throw new Error("Você não tem permissão para deletar este pet.");
    }

    const deletedPet = await PetRepository.deletePet(Number(id));
    if (!deletedPet) throw new Error("Não foi possível deletar o pet.");

    return deletedPet;
  },
};


