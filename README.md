Proteger Plus v2 - Dockerized (ready to run)
============================================
Estrutura:
- backend/  (Node.js + Express)
- frontend/ (React)
- docker-compose.yml

Como rodar (pré-requisitos: Docker e Docker Compose):
1. No diretório do projeto rode:
   docker compose up --build
2. O PostgreSQL irá inicializar e aplicar a migration que está em backend/migrations.
3. Backend: http://localhost:5000
   Frontend: http://localhost:3000

Senha padrão do banco: admin123
