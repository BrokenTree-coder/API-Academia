import express from 'express';
import { register, login } from '../controllers/auth.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/role.middleware.js';

// 1. IMPORTE OS VALIDADORES
import { registerValidator, loginValidator } from '../validators/auth.validator.js';
import { handleValidationErrors } from '../middlewares/validation.middleware.js';

const router = express.Router();

// Rota POST para registrar ALUNO
router.post('/register/aluno', 
    authMiddleware, 
    authorize('admin', 'professor'),
    registerValidator,       // <-- Valida os dados
    handleValidationErrors,  // <-- Verifica erros
    register('aluno')
);

// Rota POST para registrar PROFESSOR
router.post('/register/professor', 
    authMiddleware, 
    authorize('admin'),
    registerValidator,       // <-- Valida os dados
    handleValidationErrors,  // <-- Verifica erros
    register('professor')
);

// Rota POST para LOGIN
router.post('/login', 
    loginValidator,          // <-- Valida os dados
    handleValidationErrors,  // <-- Verifica erros
    login
);

export default router;