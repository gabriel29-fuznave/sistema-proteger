// db.js - PostgreSQL pool helper (template)
const { Pool } = require('pg');
const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'admin123',
  database: process.env.DB_NAME || 'protegerplus'
});
module.exports = { query: (text, params) => pool.query(text, params), pool };
