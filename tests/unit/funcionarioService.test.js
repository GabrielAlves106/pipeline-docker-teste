/**
 * Testes unitários do FuncionarioService.
 *
 * O repositório é mockado (jest.mock) para que o service seja testado
 * de forma isolada, sem dependência de banco de dados real.
 */

import * as repository from "../../src/repositories/funcionarioRepository.js";
import * as service from "../../src/services/funcionarioService.js";

// Mock completo do módulo repository
jest.mock("../../src/repositories/funcionarioRepository.js");

const funcionarioMock = { id: 1, name: "Gabriel", role: "Dev" };

beforeEach(() => {
  jest.clearAllMocks();
});

// ── listarFuncionarios ────────────────────────────────────────────────────────
describe("listarFuncionarios()", () => {
  test("deve retornar a lista de funcionários", async () => {
    repository.listarTodos.mockResolvedValue([funcionarioMock]);

    const result = await service.listarFuncionarios();

    expect(repository.listarTodos).toHaveBeenCalledTimes(1);
    expect(result).toEqual([funcionarioMock]);
  });
});

// ── buscarFuncionario ─────────────────────────────────────────────────────────
describe("buscarFuncionario()", () => {
  test("deve retornar funcionário quando encontrado", async () => {
    repository.buscarPorId.mockResolvedValue(funcionarioMock);

    const result = await service.buscarFuncionario(1);

    expect(result).toEqual(funcionarioMock);
  });

  test("deve lançar erro 404 quando funcionário não existe", async () => {
    repository.buscarPorId.mockResolvedValue(null);

    await expect(service.buscarFuncionario(99)).rejects.toMatchObject({
      message: "Funcionário não encontrado",
      statusCode: 404,
    });
  });
});

// ── criarFuncionario ──────────────────────────────────────────────────────────
describe("criarFuncionario()", () => {
  test("deve criar funcionário com dados válidos", async () => {
    repository.criar.mockResolvedValue({ insertId: 1 });

    const result = await service.criarFuncionario({ nome: "Gabriel", cargo: "Dev" });

    expect(repository.criar).toHaveBeenCalledWith("Gabriel", "Dev");
    expect(result).toEqual({ insertId: 1 });
  });

  test("deve lançar erro 400 quando nome está ausente", async () => {
    await expect(service.criarFuncionario({ cargo: "Dev" })).rejects.toMatchObject({
      statusCode: 400,
    });
  });

  test("deve lançar erro 400 quando nome é string vazia", async () => {
    await expect(service.criarFuncionario({ nome: "   ", cargo: "Dev" })).rejects.toMatchObject({
      statusCode: 400,
    });
  });

  test("deve lançar erro 400 quando cargo está ausente", async () => {
    await expect(service.criarFuncionario({ nome: "Gabriel" })).rejects.toMatchObject({
      statusCode: 400,
    });
  });
});

// ── atualizarFuncionario ──────────────────────────────────────────────────────
describe("atualizarFuncionario()", () => {
  test("deve atualizar funcionário existente", async () => {
    repository.buscarPorId.mockResolvedValue(funcionarioMock);
    repository.atualizar.mockResolvedValue({ affectedRows: 1 });

    const result = await service.atualizarFuncionario(1, { nome: "Gabriel Atualizado", cargo: "Senior" });

    expect(repository.atualizar).toHaveBeenCalledWith(1, "Gabriel Atualizado", "Senior");
    expect(result).toEqual({ affectedRows: 1 });
  });

  test("deve lançar erro 404 quando funcionário não existe", async () => {
    repository.buscarPorId.mockResolvedValue(null);

    await expect(service.atualizarFuncionario(99, { nome: "X" })).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  test("deve lançar erro 400 quando nenhum campo é fornecido", async () => {
    await expect(service.atualizarFuncionario(1, {})).rejects.toMatchObject({
      statusCode: 400,
    });
  });
});

// ── deletarFuncionario ────────────────────────────────────────────────────────
describe("deletarFuncionario()", () => {
  test("deve deletar funcionário existente", async () => {
    repository.buscarPorId.mockResolvedValue(funcionarioMock);
    repository.deletar.mockResolvedValue({ affectedRows: 1 });

    const result = await service.deletarFuncionario(1);

    expect(repository.deletar).toHaveBeenCalledWith(1);
    expect(result).toEqual({ affectedRows: 1 });
  });

  test("deve lançar erro 404 ao tentar deletar funcionário inexistente", async () => {
    repository.buscarPorId.mockResolvedValue(null);

    await expect(service.deletarFuncionario(99)).rejects.toMatchObject({
      statusCode: 404,
    });
  });
});
