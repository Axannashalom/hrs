const pool = require('../config/db');

const paymentModel = {
  createPayment: async (reservationId, amount, paymentDate, paymentMethod) => {
    const [result] = await pool.query(
      'INSERT INTO Payment (ReservationID, Amount, PaymentDate, PaymentMethod, Status) VALUES (?, ?, ?, ?, ?)',
      [reservationId, amount, paymentDate, paymentMethod, 'Completed']
    );
    return result.insertId;
  },

  getAllPayments: async () => {
    const [rows] = await pool.query(`
      SELECT p.PaymentID, p.ReservationID, g.FirstName, g.LastName, p.Amount, p.PaymentDate, p.PaymentMethod, p.Status
      FROM Payment p
      JOIN Reservation r ON p.ReservationID = r.ReservationID
      JOIN Guest g ON r.GuestID = g.GuestID
      ORDER BY p.PaymentDate DESC
    `);
    return rows;
  },

  getPaymentByReservation: async (reservationId) => {
    const [rows] = await pool.query(
      'SELECT * FROM Payment WHERE ReservationID = ?',
      [reservationId]
    );
    return rows;
  },

  updatePayment: async (paymentId, amount, paymentMethod, status) => {
    await pool.query(
      'UPDATE Payment SET Amount = ?, PaymentMethod = ?, Status = ? WHERE PaymentID = ?',
      [amount, paymentMethod, status, paymentId]
    );
  },

  deletePayment: async (paymentId) => {
    await pool.query('DELETE FROM Payment WHERE PaymentID = ?', [paymentId]);
  }
};

module.exports = paymentModel;
