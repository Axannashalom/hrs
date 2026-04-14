const pool = require('../config/db');

const guestModel = {
  createGuest: async (firstName, lastName, phoneNumber, email, idNumber) => {
    const [result] = await pool.query(
      'INSERT INTO Guest (FirstName, LastName, PhoneNumber, Email, IDNumber) VALUES (?, ?, ?, ?, ?)',
      [firstName, lastName, phoneNumber, email, idNumber]
    );
    return result.insertId;
  },

  getAllGuests: async () => {
    const [rows] = await pool.query('SELECT * FROM Guest ORDER BY CreatedAt DESC');
    return rows;
  },

  getGuestById: async (guestId) => {
    const [rows] = await pool.query('SELECT * FROM Guest WHERE GuestID = ?', [guestId]);
    return rows[0];
  },

  updateGuest: async (guestId, firstName, lastName, phoneNumber, email, idNumber) => {
    await pool.query(
      'UPDATE Guest SET FirstName = ?, LastName = ?, PhoneNumber = ?, Email = ?, IDNumber = ? WHERE GuestID = ?',
      [firstName, lastName, phoneNumber, email, idNumber, guestId]
    );
  },

  deleteGuest: async (guestId) => {
    await pool.query('DELETE FROM Guest WHERE GuestID = ?', [guestId]);
  }
};

module.exports = guestModel;
