import express from "express";
import funcionarioRoutes from "./routes/funcionarioRoutes.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";

/**
 * Configuração da aplicação Express.
 * Separado do ponto de entrada (server.js) para facilitar testes de integração,
 * que precisam importar o app sem iniciar o servidor.
 */
const app = express();

// ── Middlewares globais ───────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health check ──────────────────────────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// ── Rotas ─────────────────────────────────────────────────────────────────────
app.use("/funcionarios", funcionarioRoutes);

// ── Tratamento de erros (deve ser o último) ───────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
