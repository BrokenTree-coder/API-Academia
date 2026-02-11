import express from 'express';
import {
    getMeuPerfil, getMeusAlunos, getAlunoEspecifico, updateMeuPerfilProfessor,
    deleteMinhaContaProfessor, updateAluno, deleteAluno, updateProfessor, deleteProfessor
} from '../controllers/professor.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/role.middleware.js';

// 1. IMPORTE OS VALIDADORES (Note que usamos validadores de Aluno aqui também!)
import { updateProfessorValidator, idProfessorValidator } from '../validators/professor.validator.js';
import { updateAlunoValidator, idAlunoValidator } from '../validators/aluno.validator.js';
import { handleValidationErrors } from '../middlewares/validation.middleware.js';

const router = express.Router();

router.use(authMiddleware);

// --- Ações do Próprio Professor ---

router.get('/meu-perfil', authorize('professor'), getMeuPerfil);

router.put('/meu-perfil', 
    authorize('professor'), 
    updateProfessorValidator, // Valida dados do professor
    handleValidationErrors, 
    updateMeuPerfilProfessor
);

router.patch('/meu-perfil', 
    authorize('professor'), 
    updateProfessorValidator, 
    handleValidationErrors, 
    updateMeuPerfilProfessor
);

router.delete('/minha-conta', authorize('professor'), deleteMinhaContaProfessor);

// --- Ações sobre Alunos ---

router.get('/meus-alunos', authorize('admin', 'professor'), getMeusAlunos);

router.get('/meus-alunos/:idAluno', 
    authorize('admin', 'professor'), 
    idAlunoValidator,       // Valida ID do aluno
    handleValidationErrors,
    getAlunoEspecifico
);

router.put('/meus-alunos/:idAluno', 
    authorize('admin', 'professor'), 
    idAlunoValidator,       // Valida ID
    updateAlunoValidator,   // Valida dados do corpo (usando regras de aluno)
    handleValidationErrors, 
    updateAluno
);

router.patch('/meus-alunos/:idAluno', 
    authorize('admin', 'professor'),
    idAlunoValidator,
    updateAlunoValidator,
    handleValidationErrors,
    updateAluno
);

router.delete('/meus-alunos/:idAluno', 
    authorize('admin', 'professor'), 
    idAlunoValidator,
    handleValidationErrors,
    deleteAluno
);

// --- Ações de Admin sobre Professores ---

router.put('/:idProfessor', 
    authorize('admin'), 
    idProfessorValidator,     // Valida ID
    updateProfessorValidator, // Valida corpo
    handleValidationErrors, 
    updateProfessor
);

router.patch('/:idProfessor', 
    authorize('admin'), 
    idProfessorValidator, 
    updateProfessorValidator, 
    handleValidationErrors, 
    updateProfessor
);

router.delete('/:idProfessor', 
    authorize('admin'), 
    idProfessorValidator, 
    handleValidationErrors, 
    deleteProfessor
);

export default router;