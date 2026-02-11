import ProfessorService from '../services/professor.service.js';
import AlunoService from '../services/aluno.service.js';
import ProfessorRepository from '../repositories/professor.repository.js'; // Precisa de um método findAll
import AlunoRepository from '../repositories/aluno.repository.js'; // Precisa de um método findAll

export const getDashboard = async (req, res, next) => {
    try {
        // Atenção: Você precisará garantir que seus Repositories tenham o método 'findAll'
        // Se não tiverem, adicione-os (Mongoose: Model.find().lean())
        const professores = await ProfessorRepository.findAll(); // Adapte se necessário
        const alunos = await AlunoRepository.findAll();          // Adapte se necessário

        res.render('dashboard', {
            professores,
            alunos
        });
    } catch (error) {
        next(error);
    }
};