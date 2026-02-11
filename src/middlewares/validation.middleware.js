import { validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            mensagem: "Erro de validação nos dados enviados.",
            erros: errors.array() 
        });
    }
    next();
};