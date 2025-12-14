const pool = require('../db');

class Session {
  constructor(id, sport_id, creator_id, date, time, venue, players, status, cancel_reason) {
    this.id = id;
    this.sport_id = sport_id;
    this.creator_id = creator_id;
    this.date = date;
    this.time = time;
    this.venue = venue;
    this.players = players;
    this.status = status;
    this.cancel_reason = cancel_reason;
  }

  static async create(sport_id, creator_id, date, time, venue, players = []) {
    const query = 'INSERT INTO sessions (sport_id, creator_id, date, time, venue, players, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *';
    const values = [sport_id, creator_id, date, time, venue, JSON.stringify(players), 'active'];
    const result = await pool.query(query, values);
    const row = result.rows[0];
    let parsedPlayers = [];
    try {
      parsedPlayers = row.players ? JSON.parse(row.players) : [];
    } catch (error) {
      console.warn(`Invalid JSON in players field for new session:`, row.players);
      parsedPlayers = [];
    }
    return new Session(row.id, row.sport_id, row.creator_id, row.date, row.time, row.venue, parsedPlayers, row.status, row.cancel_reason);
  }

  static async findAll() {
    const query = `
      SELECT id, sport_id, creator_id, date, time, venue,
             CASE
               WHEN players IS NULL THEN '[]'
               WHEN players = '' THEN '[]'
               WHEN players::text = 'null' THEN '[]'
               ELSE players::text
             END as players,
             status, cancel_reason
      FROM sessions
      ORDER BY date, time
    `;
    const result = await pool.query(query);
    return result.rows.map(row => {
      let parsedPlayers = [];
      try {
        parsedPlayers = row.players ? JSON.parse(row.players) : [];
      } catch (error) {
        console.warn(`Invalid JSON in players field for session ${row.id}:`, row.players);
        parsedPlayers = [];
      }
      return new Session(row.id, row.sport_id, row.creator_id, row.date, row.time, row.venue, parsedPlayers, row.status, row.cancel_reason);
    });
  }

  static async findById(id) {
    const query = `
      SELECT id, sport_id, creator_id, date, time, venue,
             CASE
               WHEN players IS NULL THEN '[]'
               WHEN players = '' THEN '[]'
               WHEN players::text = 'null' THEN '[]'
               ELSE players::text
             END as players,
             status, cancel_reason
      FROM sessions WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    if (result.rows.length > 0) {
      const row = result.rows[0];
      let parsedPlayers = [];
      try {
        parsedPlayers = row.players ? JSON.parse(row.players) : [];
      } catch (error) {
        console.warn(`Invalid JSON in players field for session ${row.id}:`, row.players);
        parsedPlayers = [];
      }
      return new Session(row.id, row.sport_id, row.creator_id, row.date, row.time, row.venue, parsedPlayers, row.status, row.cancel_reason);
    }
    return null;
  }

  static async join(session_id, user_id) {
    const query = `
      UPDATE sessions SET players = players || $1 WHERE id = $2
      RETURNING id, sport_id, creator_id, date, time, venue,
               CASE
                 WHEN players IS NULL THEN '[]'
                 WHEN players = '' THEN '[]'
                 WHEN players::text = 'null' THEN '[]'
                 ELSE players::text
               END as players,
               status, cancel_reason
    `;
    const values = [JSON.stringify([user_id]), session_id];
    const result = await pool.query(query, values);
    if (result.rows.length > 0) {
      const row = result.rows[0];
      let parsedPlayers = [];
      try {
        parsedPlayers = row.players ? JSON.parse(row.players) : [];
      } catch (error) {
        console.warn(`Invalid JSON in players field for session ${row.id}:`, row.players);
        parsedPlayers = [];
      }
      return new Session(row.id, row.sport_id, row.creator_id, row.date, row.time, row.venue, parsedPlayers, row.status, row.cancel_reason);
    }
    return null;
  }

  static async cancel(id, reason) {
    const query = `
      UPDATE sessions SET status = $1, cancel_reason = $2 WHERE id = $3
      RETURNING id, sport_id, creator_id, date, time, venue,
               CASE
                 WHEN players IS NULL THEN '[]'
                 WHEN players = '' THEN '[]'
                 WHEN players::text = 'null' THEN '[]'
                 ELSE players::text
               END as players,
               status, cancel_reason
    `;
    const values = ['cancelled', reason, id];
    const result = await pool.query(query, values);
    if (result.rows.length > 0) {
      const row = result.rows[0];
      let parsedPlayers = [];
      try {
        parsedPlayers = row.players ? JSON.parse(row.players) : [];
      } catch (error) {
        console.warn(`Invalid JSON in players field for session ${row.id}:`, row.players);
        parsedPlayers = [];
      }
      return new Session(row.id, row.sport_id, row.creator_id, row.date, row.time, row.venue, parsedPlayers, row.status, row.cancel_reason);
    }
    return null;
  }
}

module.exports = Session;