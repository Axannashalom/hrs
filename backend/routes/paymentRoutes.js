const express = require('express');
const paymentController = require('../controllers/paymentController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, paymentController.createPayment);
router.get('/', authMiddleware, paymentController.getAllPayments);
router.get('/:reservationId', authMiddleware, paymentController.getPaymentByReservation);
router.put('/:paymentId', authMiddleware, paymentController.updatePayment);
router.delete('/:paymentId', authMiddleware, paymentController.deletePayment);

module.exports = router;
