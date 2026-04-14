const pool = require('../config/db');

const roomModel = {
  createRoom: async (roomNumber, categoryId) => {
    await pool.query(
      'INSERT INTO Room (RoomNumber, CategoryID) VALUES (?, ?)',
      [roomNumber, categoryId]
    );
  },

  getAllRooms: async () => {
    const [rows] = await pool.query(`
      SELECT r.RoomNumber, r.Status, rc.CategoryName, rc.PricePerNight, rc.Description
      FROM Room r
      JOIN RoomCategory rc ON r.CategoryID = rc.CategoryID
      ORDER BY r.RoomNumber
    `);
    return rows;
  },

  getRoomByNumber: async (roomNumber) => {
    const [rows] = await pool.query(`
      SELECT r.RoomNumber, r.Status, rc.CategoryID, rc.CategoryName, rc.PricePerNight
      FROM Room r
      JOIN RoomCategory rc ON r.CategoryID = rc.CategoryID
      WHERE r.RoomNumber = ?
    `, [roomNumber]);
    return rows[0];
  },

  getAvailableRooms: async (checkInDate, checkOutDate) => {
    const [rows] = await pool.query(`
      SELECT r.RoomNumber, r.Status, rc.CategoryName, rc.PricePerNight
      FROM Room r
      JOIN RoomCategory rc ON r.CategoryID = rc.CategoryID
      WHERE r.RoomNumber NOT IN (
        SELECT RoomNumber FROM Reservation 
        WHERE Status != 'Cancelled' AND (
          (CheckInDate <= ? AND CheckOutDate > ?) OR
          (CheckInDate < ? AND CheckOutDate >= ?) OR
          (CheckInDate >= ? AND CheckOutDate <= ?)
        )
      )
      AND r.Status = 'Available'
      ORDER BY rc.PricePerNight
    `, [checkOutDate, checkInDate, checkOutDate, checkInDate, checkInDate, checkOutDate]);
    return rows;
  },

  updateRoomStatus: async (roomNumber, status) => {
    await pool.query('UPDATE Room SET Status = ? WHERE RoomNumber = ?', [status, roomNumber]);
  },

  deleteRoom: async (roomNumber) => {
    await pool.query('DELETE FROM Room WHERE RoomNumber = ?', [roomNumber]);
  },

  getRoomCategories: async () => {
    const [rows] = await pool.query('SELECT * FROM RoomCategory');
    return rows;
  }
};

module.exports = roomModel;
