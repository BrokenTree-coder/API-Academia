import express from 'express';
import authRoutes from './src/routes/auth.routes.js';
import alunoRoutes from './src/routes/aluno.routes.js';
import professoresRoutes from './src/routes/professor.routes.js';
import treinoRoutes from './src/routes/treino.routes.js';
import webRoutes from './src/routes/web.routes.js';
import { globalErrorHandler } from './src/middlewares/error.middleware.js';
import { connectDB } from './src/database/config.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORTA = process.env.PORTA || 3000; 

// Configuração do Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'src/views')); // Atenção ao caminho!
app.use(express.static(path.join(__dirname, 'public'))); // Se tiver CSS

app.use(express.json());

app.get('/api', (req, res) => {
  res.json({ message: 'Você está na API-Academia com MongoDB!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/alunos', alunoRoutes);
app.use('/api/professores', professoresRoutes);
app.use('/api/treinos', treinoRoutes);
app.use('/', webRoutes);

app.use(globalErrorHandler);

async function startServer() {
    await connectDB();
    app.listen(PORTA, () => {
        console.log(`Servidor rodando na porta: ${PORTA}`);
    });
}

startServer();