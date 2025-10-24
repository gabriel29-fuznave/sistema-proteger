# Correções aplicadas automaticamente

- Added dependencies ['cors', 'bcryptjs'] to backend/package.json
- Created .env.example

Please review and pin dependency versions as needed.

## Correções adicionais aplicadas:
- Updated backend/server.js: added dotenv config and cors usage (if missing)
- Pinned/added backend dependencies to stable versions in backend/package.json
- Pinned frontend dependencies where applicable in frontend/package.json
- Added non-root user steps to backend/Dockerfile
- Added non-root user steps to frontend/Dockerfile runner stage
- Created docker-compose.prod.yml for production (no bind-mounts, restart always)
