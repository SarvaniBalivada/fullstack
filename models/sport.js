const pool = require('../db');

class Sport {
  constructor(id, name, created_by) {
    this.id = id;
    this.name = name;
    this.created_by = created_by;
  }

  static async create(name, created_by) {
    const query = 'INSERT INTO sports (name, created_by) VALUES ($1, $2) RETURNING *';
    const values = [name, created_by];
    const result = await pool.query(query, values);
    return new Sport(result.rows[0].id, result.rows[0].name, result.rows[0].created_by);
  }

  static async findAll() {
    const query = 'SELECT * FROM sports';
    const result = await pool.query(query);
    return result.rows.map(row => new Sport(row.id, row.name, row.created_by));
  }

  static async findById(id) {
    const query = 'SELECT * FROM sports WHERE id = $1';
    const result = await pool.query(query, [id]);
    if (result.rows.length > 0) {
      const row = result.rows[0];
      return new Sport(row.id, row.name, row.created_by);
    }
    return null;
  }

  static async update(id, name) {
    const query = 'UPDATE sports SET name = $1 WHERE id = $2 RETURNING *';
    const values = [name, id];
    const result = await pool.query(query, values);
    if (result.rows.length > 0) {
      const row = result.rows[0];
      return new Sport(row.id, row.name, row.created_by);
    }
    return null;
  }
}

module.exports = Sport;