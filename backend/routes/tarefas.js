const express = require('express'); const router = express.Router(); const tarefas = require('../controllers/TarefasController');
const auth = require('../middleware/auth'); const validate = require('../middleware/validate'); const Joi = require('joi');
const criarSchema = Joi.object({ titulo: Joi.string().min(3).required(), descricao: Joi.string().allow('').optional(), prioridade: Joi.string().valid('Baixa','Média','Alta').optional() });
const statusSchema = Joi.object({ status: Joi.string().valid('A Fazer','Em Progresso','Concluído').required() });
router.get('/', tarefas.listarTarefas); router.post('/', auth, validate(criarSchema), tarefas.criarTarefa); router.put('/:id', auth, validate(statusSchema), tarefas.atualizarStatus);
module.exports = router;
