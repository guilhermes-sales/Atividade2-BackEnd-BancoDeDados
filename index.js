const express = require('express');
const relatorioRoutes = require('./routes/relatorioRoutes');

const app = express();
app.use(express.json());

app.use('/api', relatorioRoutes);

const PORTA = 3000;
app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
    console.log(`Consulta geral: http://localhost:3000/api/matriculas`);
    console.log(`Consulta com filtro: http://localhost:3000/api/matriculas/curso/Java`);
});