/**
 * Utilitário para padronizar todas as respostas da API.
 * Garante um contrato consistente para o consumidor da API.
 */

export const success = (res, data = null, message = "Operação realizada com sucesso", statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const created = (res, data, message = "Recurso criado com sucesso") => {
  return success(res, data, message, 201);
};

export const error = (res, message = "Erro interno do servidor", statusCode = 500, details = null) => {
  const body = {
    success: false,
    message,
  };

  if (details) body.details = details;

  return res.status(statusCode).json(body);
};

export const notFound = (res, message = "Recurso não encontrado") => {
  return error(res, message, 404);
};

export const badRequest = (res, message = "Requisição inválida", details = null) => {
  return error(res, message, 400, details);
};
