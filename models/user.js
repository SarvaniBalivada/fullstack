const pool = require('../db');

class User {
  constructor(id, name, email, password, role) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
  }

  static async create(name, email, password, role = 'player') {
    const query = 'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *';
    const values = [name, email, password, role];
    const result = await pool.query(query, values);
    return new User(result.rows[0].id, result.rows[0].name, result.rows[0].email, result.rows[0].password, result.rows[0].role);
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    if (result.rows.length > 0) {
      const row = result.rows[0];
      return new User(row.id, row.name, row.email, row.password, row.role);
    }
    return null;
  }

  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await pool.query(query, [id]);
    if (result.rows.length > 0) {
      const row = result.rows[0];
      return new User(row.id, row.name, row.email, row.password, row.role);
    }
    return null;
  }
}

module.exports = User;