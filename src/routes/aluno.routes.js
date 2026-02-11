import express from 'express';
import { getMeuPerfil, getMeusTreinos, updateMeuPerfil, deleteMinhaConta } from '../controllers/aluno.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/role.middleware.js';

// 1. IMPORTE OS VALIDADORES
import { updateAlunoValidator } from '../validators/aluno.validator.js';
import { handleValidationErrors } from '../middlewares/validation.middleware.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/meu-perfil', authorize('aluno'), getMeuPerfil);
router.get('/meus-treinos', authorize('aluno'), getMeusTreinos);

// Atualizar Perfil (PUT e PATCH)
router.put('/meu-perfil', 
    authorize('aluno'), 
    updateAlunoValidator,    // <-- Valida os dados permitidos
    handleValidationErrors, 
    updateMeuPerfil
);

router.patch('/meu-perfil', 
    authorize('aluno'), 
    updateAlunoValidator,    // <-- Valida os dados permitidos
    handleValidationErrors, 
    updateMeuPerfil
);

router.delete('/minha-conta', authorize('aluno'), deleteMinhaConta);

export default router;