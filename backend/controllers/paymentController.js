const paymentModel = require('../models/Payment');

const paymentController = {
  createPayment: async (req, res) => {
    try {
      const { reservationId, amount, paymentDate, paymentMethod } = req.body;

      if (!reservationId || !amount || !paymentMethod) {
        return res.status(400).json({ message: 'Reservation ID, amount, and payment method required' });
      }

      const paymentId = await paymentModel.createPayment(
        reservationId,
        amount,
        paymentDate || new Date(),
        paymentMethod
      );

      res.status(201).json({
        message: 'Payment recorded successfully',
        paymentId
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getAllPayments: async (req, res) => {
    try {
      const payments = await paymentModel.getAllPayments();
      res.json(payments);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getPaymentByReservation: async (req, res) => {
    try {
      const { reservationId } = req.params;
      const payments = await paymentModel.getPaymentByReservation(reservationId);
      res.json(payments);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  updatePayment: async (req, res) => {
    try {
      const { paymentId } = req.params;
      const { amount, paymentMethod, status } = req.body;

      await paymentModel.updatePayment(paymentId, amount, paymentMethod, status);
      res.json({ message: 'Payment updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  deletePayment: async (req, res) => {
    try {
      const { paymentId } = req.params;
      await paymentModel.deletePayment(paymentId);
      res.json({ message: 'Payment deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
};

module.exports = paymentController;
