const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'sarvani9418',  // Replace with your actual PostgreSQL password
  port: 3000,  // PostgreSQL is running on port 3000
  connectionTimeoutMillis: 10000,
  ssl: false,  // Set to true if SSL is required
});

// Handle connection errors
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

pool.on('connect', () => {
  console.log('Connected to PostgreSQL database');
});

module.exports = pool;