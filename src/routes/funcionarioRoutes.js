import { Router } from "express";
import * as controller from "../controllers/funcionarioController.js";

const router = Router();

/**
 * Rotas do recurso /funcionarios
 * GET    /funcionarios        → listar todos
 * GET    /funcionarios/:id    → buscar por ID
 * POST   /funcionarios        → criar
 * PUT    /funcionarios/:id    → atualizar
 * DELETE /funcionarios/:id    → deletar
 */

router.get("/", controller.listar);
router.get("/:id", controller.buscarPorId);
router.post("/", controller.criar);
router.put("/:id", controller.atualizar);
router.delete("/:id", controller.deletar);

export default router;
