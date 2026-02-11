import express from 'express';
import { getDashboard } from '../controllers/web.controller.js';

const router = express.Router();

// Rota pública para visualizar o dashboard (ou proteja se quiser)
router.get('/', getDashboard);

export default router;