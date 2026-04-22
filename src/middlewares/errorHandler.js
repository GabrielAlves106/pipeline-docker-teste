/**
 * Middleware global de tratamento de erros.
 * Deve ser registrado por último no Express (após todas as rotas).
 *
 * Centraliza o tratamento de erros e garante que nenhum stack trace
 * vaze para o cliente em ambiente de produção.
 */

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === "production";

  console.error(`[ERROR] ${statusCode} - ${err.message}`, {
    path: req.path,
    method: req.method,
    stack: isProduction ? undefined : err.stack,
  });

  return res.status(statusCode).json({
    success: false,
    message: err.message || "Erro interno do servidor",
    ...(isProduction ? {} : { stack: err.stack }),
  });
}

/**
 * Middleware para rotas não encontradas (404).
 */
export function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: `Rota '${req.method} ${req.path}' não encontrada`,
  });
}
