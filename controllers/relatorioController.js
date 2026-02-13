const db = require('../config/db');

const listarTodas = async (req, res) => {
    try {
        const query = `
            SELECT alunos.nome AS nome_aluno, cursos.titulo AS nome_curso, matriculas.data_matricula
            FROM alunos
            INNER JOIN matriculas ON alunos.id = matriculas.aluno_id
            INNER JOIN cursos ON matriculas.curso_id = cursos.id
            ORDER BY alunos.nome;
        `;
        const [linhas] = await db.query(query);
        res.json(linhas);
    } catch (erro) {
        console.error('Erro na consulta geral:', erro);
        res.status(500).json({ mensagem: 'Erro interno ao buscar os dados.' });
    }
};


const buscarPorCurso = async (req, res) => {
    try {
        const { nomeCurso } = req.params; 
        
        const query = `
            SELECT alunos.nome AS nome_aluno, cursos.titulo AS nome_curso, matriculas.data_matricula
            FROM alunos
            INNER JOIN matriculas ON alunos.id = matriculas.aluno_id
            INNER JOIN cursos ON matriculas.curso_id = cursos.id
            WHERE cursos.titulo LIKE ?
            ORDER BY alunos.nome;
        `;
        
        const [linhas] = await db.query(query, [`%${nomeCurso}%`]);

        if (linhas.length === 0) {
            return res.status(404).json({ mensagem: 'Nenhum aluno encontrado para este curso.' });
        }

        res.json(linhas);
    } catch (erro) {
        console.error('Erro na busca filtrada:', erro);
        res.status(500).json({ mensagem: 'Erro interno ao filtrar os dados.' });
    }
};

module.exports = { listarTodas, buscarPorCurso };