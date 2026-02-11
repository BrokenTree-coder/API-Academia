import express from 'express';
import { criarTreino, editarTreino, deletarTreino } from '../controllers/treino.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/role.middleware.js';

// 1. IMPORTE OS VALIDADORES
import { criarTreinoValidator, idTreinoValidator } from '../validators/treino.validator.js';
import { handleValidationErrors } from '../middlewares/validation.middleware.js';

const router = express.Router();

router.use(authMiddleware);

// Criar Treino (Valida o corpo)
router.post('/', 
    authorize('admin', 'professor'), 
    criarTreinoValidator, 
    handleValidationErrors, 
    criarTreino
);

// Editar Treino (Valida ID na URL + Corpo)
router.put('/:idTreino', 
    authorize('admin', 'professor'), 
    idTreinoValidator,      // Valida o ID
    criarTreinoValidator,   // Valida o corpo (reutilizando o de criação)
    handleValidationErrors, 
    editarTreino
);

router.patch('/:idTreino', 
    authorize('admin', 'professor'), 
    idTreinoValidator,
    // Nota: Para PATCH idealmente teríamos um validador com .optional(), 
    // mas podemos usar o criarTreinoValidator se quisermos ser rígidos ou criar um específico depois.
    // Por enquanto, vamos validar ao menos o ID:
    handleValidationErrors, 
    editarTreino
);

// Deletar Treino (Valida ID na URL)
router.delete('/:idTreino', 
    authorize('admin', 'professor'), 
    idTreinoValidator, 
    handleValidationErrors, 
    deletarTreino
);

export default router;