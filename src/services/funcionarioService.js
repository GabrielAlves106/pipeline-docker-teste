import * as repository from "../repositories/funcionarioRepository.js";

/**
 * Camada de Serviço (Service).
 * Contém toda a lógica e regras de negócio da entidade Funcionário.
 * Não deve conhecer detalhes de HTTP (req/res) nem de banco de dados.
 */

export async function listarFuncionarios() {
  return repository.listarTodos();
}

export async function buscarFuncionario(id) {
  const funcionario = await repository.buscarPorId(id);
  if (!funcionario) {
    const err = new Error("Funcionário não encontrado");
    err.statusCode = 404;
    throw err;
  }
  return funcionario;
}

export async function criarFuncionario(data) {
  const { nome, cargo } = data;

  if (!nome || typeof nome !== "string" || nome.trim() === "") {
    const err = new Error("O campo 'nome' é obrigatório e deve ser uma string não vazia");
    err.statusCode = 400;
    throw err;
  }

  if (!cargo || typeof cargo !== "string" || cargo.trim() === "") {
    const err = new Error("O campo 'cargo' é obrigatório e deve ser uma string não vazia");
    err.statusCode = 400;
    throw err;
  }

  return repository.criar(nome.trim(), cargo.trim());
}

export async function atualizarFuncionario(id, data) {
  const { nome, cargo } = data;

  if (!nome && !cargo) {
    const err = new Error("Ao menos um campo ('nome' ou 'cargo') deve ser fornecido para atualização");
    err.statusCode = 400;
    throw err;
  }

  // Garante que o funcionário existe antes de tentar atualizar
  const existente = await repository.buscarPorId(id);
  if (!existente) {
    const err = new Error("Funcionário não encontrado");
    err.statusCode = 404;
    throw err;
  }

  const novoNome = nome ? nome.trim() : existente.name;
  const novoCargo = cargo ? cargo.trim() : existente.role;

  return repository.atualizar(id, novoNome, novoCargo);
}

export async function deletarFuncionario(id) {
  const existente = await repository.buscarPorId(id);
  if (!existente) {
    const err = new Error("Funcionário não encontrado");
    err.statusCode = 404;
    throw err;
  }

  return repository.deletar(id);
}
