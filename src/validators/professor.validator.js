import { body, param } from 'express-validator';

export const updateProfessorValidator = [
    body('nome').optional().isString().withMessage('Nome deve ser texto.'),
    body('email').optional().isEmail().withMessage('Email inválido.'),
    body('telefone').optional().isString(),
    body('CREF').optional().isString().withMessage('CREF inválido.'),
    body('senha').not().exists().withMessage('A senha não pode ser alterada por esta rota.')
];

export const idProfessorValidator = [
    param('idProfessor').notEmpty().isString().withMessage('ID do professor inválido.')
];