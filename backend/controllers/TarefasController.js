const db = require('../db'); const logger = require('../logger');
exports.listarTarefas = async (req, res) => {
  try { const result = await db.query('SELECT * FROM tarefas ORDER BY id DESC'); res.json(result.rows); }
  catch (err) { logger.error('Erro listarTarefas: ' + err.message); res.status(500).json({ message: 'Erro ao listar tarefas' }); }
};
exports.criarTarefa = async (req, res) => {
  try { const { titulo, descricao, prioridade } = req.body;
    const result = await db.query('INSERT INTO tarefas (titulo, descricao, prioridade) VALUES ($1, $2, $3) RETURNING *',
    [titulo, descricao || '', prioridade || 'Média']); res.status(201).json(result.rows[0]);
  } catch (err) { logger.error('Erro criarTarefa: ' + err.message); res.status(500).json({ message: 'Erro ao criar tarefa' }); }
};
exports.atualizarStatus = async (req, res) => {
  try { const { id } = req.params; const { status } = req.body; await db.query('UPDATE tarefas SET status=$1 WHERE id=$2', [status, id]); res.json({ message: 'Status atualizado' }); }
  catch (err) { logger.error('Erro atualizarStatus: ' + err.message); res.status(500).json({ message: 'Erro ao atualizar status' }); }
};
