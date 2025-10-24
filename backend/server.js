require('dotenv').config();
const express = require('express'); const cors = require('cors');
const app = express(); app.use(cors());
const logger = require('./logger');
app.use(express.json());
app.get('/health', (req, res) => res.json({ status: 'ok' }));
const tarefasRoutes = require('./routes/tarefas'); app.use('/api/tarefas', tarefasRoutes);
app.use((err, req, res, next) => { logger.error(err.stack); res.status(500).json({ message: 'Erro interno do servidor' }); });
const port = process.env.PORT || 5000; app.listen(port, () => logger.info(`Backend rodando na porta ${port}`));
