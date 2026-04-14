const pool = require('../config/db');

const userModel = {
  findByUsername: async (username) => {
    const [rows] = await pool.query('SELECT * FROM User WHERE Username = ?', [username]);
    return rows[0];
  },

  createUser: async (username, hashedPassword, email, role) => {
    await pool.query(
      'INSERT INTO User (Username, Password, Email, Role) VALUES (?, ?, ?, ?)',
      [username, hashedPassword, email, role]
    );
  },

  getAllUsers: async () => {
    const [rows] = await pool.query('SELECT UserID, Username, Email, Role FROM User');
    return rows;
  }
};

module.exports = userModel;
