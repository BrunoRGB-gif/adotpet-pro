// services/userService.js
import { UserRepository } from "../repositories/userRepository.js";
import bcrypt from "bcrypt";

// Registrar usuário
export async function registerUser(data) {
  const hashedPassword = await bcrypt.hash(data.senha, 10);

  return await UserRepository.createUser({
    nome: data.nome,
    email: data.email,
    senha: hashedPassword,
     telefone: data.telefone 
  });
}


// Login de usuário
export async function loginUser(email, senha) {
  const user = await UserRepository.findByEmail(email);
  if (!user) return null;

  const isValid = await bcrypt.compare(senha, user.senha);
  return isValid ? user : null;
}

// Buscar usuário por ID
export async function getUserById(id) {
  return await UserRepository.findById(id);
}

// Buscar todos os usuários
export async function getAllUsers() {
  return await UserRepository.findAll();
}

// Atualizar usuário
export async function updateUser(id, data) {
  if (data.senha) {
    data.senha = await bcrypt.hash(data.senha, 10);
  }
  return await UserRepository.updateUser(id, data);
}

// Deletar usuário
export async function deleteUser(id) {
  return await UserRepository.deleteUser(id);
}





