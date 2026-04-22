import * as service from "../services/funcionarioService.js";
import * as response from "../utils/apiResponse.js";

/**
 * Camada de Controller.
 * Responsável por:
 * - Receber a requisição HTTP
 * - Delegar para o Service
 * - Retornar a resposta HTTP padronizada
 *
 * NÃO deve conter lógica de negócio.
 */

export async function listar(req, res, next) {
  try {
    const funcionarios = await service.listarFuncionarios();
    return response.success(res, funcionarios, "Funcionários listados com sucesso");
  } catch (err) {
    next(err);
  }
}

export async function buscarPorId(req, res, next) {
  try {
    const funcionario = await service.buscarFuncionario(req.params.id);
    return response.success(res, funcionario);
  } catch (err) {
    next(err);
  }
}

export async function criar(req, res, next) {
  try {
    const result = await service.criarFuncionario(req.body);
    return response.created(res, result);
  } catch (err) {
    next(err);
  }
}

export async function atualizar(req, res, next) {
  try {
    const result = await service.atualizarFuncionario(req.params.id, req.body);
    return response.success(res, result, "Funcionário atualizado com sucesso");
  } catch (err) {
    next(err);
  }
}

export async function deletar(req, res, next) {
  try {
    await service.deletarFuncionario(req.params.id);
    return response.success(res, null, "Funcionário deletado com sucesso");
  } catch (err) {
    next(err);
  }
}
