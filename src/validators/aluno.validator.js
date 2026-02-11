import { body, param } from 'express-validator';

export const updateAlunoValidator = [
    body('nome').optional().isString().withMessage('Nome deve ser texto.'),
    body('email').optional().isEmail().withMessage('Email inválido.'),
    body('telefone').optional().isString(),
    body('data_nascimento').optional().isString().withMessage('Data de nascimento inválida.'),
    body('objetivo').optional().isString(),
    // Impede que o aluno tente mudar sua própria senha ou ID por essa rota se não for a intenção
    body('senha').not().exists().withMessage('A senha não pode ser alterada por esta rota.'),
    body('id').not().exists().withMessage('O ID não pode ser alterado.')
];

export const idAlunoValidator = [
    param('idAluno').notEmpty().isString().withMessage('ID do aluno inválido.')
];