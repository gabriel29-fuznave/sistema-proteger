CREATE TABLE IF NOT EXISTS tarefas (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(100) NOT NULL,
  descricao TEXT,
  status VARCHAR(20) DEFAULT 'A Fazer',
  prioridade VARCHAR(20) DEFAULT 'Média',
  criado_em TIMESTAMP DEFAULT NOW()
);
