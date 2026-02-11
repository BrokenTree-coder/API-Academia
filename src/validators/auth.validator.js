import { body } from 'express-validator';

export const registerValidator = [
    body('nome')
        .notEmpty().withMessage('O nome é obrigatório.')
        .isString(),
    body('email')
        .isEmail().withMessage('Forneça um email válido.'),
    body('senha')
        .isLength({ min: 6 }).withMessage('A senha deve ter no mínimo 6 caracteres.'),
    // Validação condicional baseada no tipo de usuário pode ser feita aqui ou separada
    body('CREF').if((value, { req }) => req.url.includes('professor'))
        .notEmpty().withMessage('O CREF é obrigatório para professores.')
];

export const loginValidator = [
    body('email').isEmail().withMessage('Email inválido.'),
    body('senha').notEmpty().withMessage('Senha é obrigatória.')
];