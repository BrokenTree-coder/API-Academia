import { body, param } from 'express-validator';

export const criarTreinoValidator = [
    body('alunoId').notEmpty().withMessage('ID do aluno é obrigatório.'),
    body('nome').notEmpty().withMessage('Nome do treino é obrigatório.'),
    body('exercicios').isArray({ min: 1 }).withMessage('O treino deve ter pelo menos um exercício.'),
    body('exercicios.*.nome').notEmpty().withMessage('Nome do exercício é obrigatório.'),
    body('exercicios.*.series').isInt({ min: 1 }),
    body('exercicios.*.reps').isInt({ min: 1 })
];

export const idTreinoValidator = [
    param('idTreino').isString().notEmpty().withMessage('ID do treino inválido.')
];