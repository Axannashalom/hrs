const pool = require('../config/db');

const reservationModel = {
  createReservation: async (guestId, roomNumber, checkInDate, checkOutDate, totalCost) => {
    const [result] = await pool.query(
      'INSERT INTO Reservation (GuestID, RoomNumber, CheckInDate, CheckOutDate, TotalCost, Status) VALUES (?, ?, ?, ?, ?, ?)',
      [guestId, roomNumber, checkInDate, checkOutDate, totalCost, 'Confirmed']
    );
    return result.insertId;
  },

  getAllReservations: async () => {
    const [rows] = await pool.query(`
      SELECT r.ReservationID, r.GuestID, g.FirstName, g.LastName, g.PhoneNumber, g.Email,
        r.RoomNumber, r.CheckInDate, r.CheckOutDate, r.TotalCost, r.Status, r.CreatedAt
      FROM Reservation r
      JOIN Guest g ON r.GuestID = g.GuestID
      ORDER BY r.CheckInDate DESC
    `);
    return rows;
  },

  getReservationById: async (reservationId) => {
    const [rows] = await pool.query(`
      SELECT r.ReservationID, r.GuestID, g.FirstName, g.LastName, g.PhoneNumber, g.Email, g.IDNumber,
        r.RoomNumber, r.CheckInDate, r.CheckOutDate, r.TotalCost, r.Status, r.CreatedAt
      FROM Reservation r
      JOIN Guest g ON r.GuestID = g.GuestID
      WHERE r.ReservationID = ?
    `, [reservationId]);
    return rows[0];
  },

  updateReservation: async (reservationId, checkInDate, checkOutDate, totalCost, status) => {
    await pool.query(
      'UPDATE Reservation SET CheckInDate = ?, CheckOutDate = ?, TotalCost = ?, Status = ? WHERE ReservationID = ?',
      [checkInDate, checkOutDate, totalCost, status, reservationId]
    );
  },

  updateReservationStatus: async (reservationId, status) => {
    await pool.query('UPDATE Reservation SET Status = ? WHERE ReservationID = ?', [status, reservationId]);
  },

  deleteReservation: async (reservationId) => {
    await pool.query('DELETE FROM Reservation WHERE ReservationID = ?', [reservationId]);
  },

  getReservationsByDateRange: async (startDate, endDate) => {
    const [rows] = await pool.query(`
      SELECT r.ReservationID, g.FirstName, g.LastName, r.RoomNumber, r.CheckInDate, r.CheckOutDate, r.TotalCost
      FROM Reservation r
      JOIN Guest g ON r.GuestID = g.GuestID
      WHERE r.CheckInDate >= ? AND r.CheckInDate <= ? AND r.Status != 'Cancelled'
      ORDER BY r.CheckInDate
    `, [startDate, endDate]);
    return rows;
  }
};

module.exports = reservationModel;
