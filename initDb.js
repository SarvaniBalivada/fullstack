const pool = require('./db');

const createTables = async () => {
  const usersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(10) DEFAULT 'player'
    );
  `;

  const sportsTable = `
    CREATE TABLE IF NOT EXISTS sports (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      created_by INTEGER REFERENCES users(id)
    );
  `;

  const sessionsTable = `
    CREATE TABLE IF NOT EXISTS sessions (
      id SERIAL PRIMARY KEY,
      sport_id INTEGER REFERENCES sports(id),
      creator_id INTEGER REFERENCES users(id),
      date DATE NOT NULL,
      time TIME NOT NULL,
      venue VARCHAR(255),
      players JSONB,
      status VARCHAR(20) DEFAULT 'active',
      cancel_reason TEXT
    );
  `;

  try {
    await pool.query(usersTable);
    await pool.query(sportsTable);
    await pool.query(sessionsTable);
    console.log('Tables created successfully');
  } catch (err) {
    console.error('Error creating tables', err);
  }
};

createTables();