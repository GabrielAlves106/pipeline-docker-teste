import db from "../config/database.js";

/**
 * Camada de acesso a dados (Repository).
 * Responsável exclusivamente por executar queries no banco.
 * Nenhuma regra de negócio deve existir aqui.
 */

export async function criar(nome, cargo) {
  const [result] = await db.execute(
    "INSERT INTO employees (name, role) VALUES (?, ?)",
    [nome, cargo]
  );
  return result;
}

export async function buscarPorId(id) {
  const [rows] = await db.execute(
    "SELECT * FROM employees WHERE id = ?",
    [id]
  );
  return rows[0] || null;
}

export async function listarTodos() {
  const [rows] = await db.execute("SELECT * FROM employees");
  return rows;
}

export async function atualizar(id, nome, cargo) {
  const [result] = await db.execute(
    "UPDATE employees SET name = ?, role = ? WHERE id = ?",
    [nome, cargo, id]
  );
  return result;
}

export async function deletar(id) {
  const [result] = await db.execute(
    "DELETE FROM employees WHERE id = ?",
    [id]
  );
  return result;
}
