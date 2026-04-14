const express = require('express');
const reservationController = require('../controllers/reservationController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, reservationController.createReservation);
router.get('/', authMiddleware, reservationController.getAllReservations);
router.get('/report/daily', authMiddleware, reservationController.getDailyReport);
router.get('/:reservationId', authMiddleware, reservationController.getReservationById);
router.put('/:reservationId', authMiddleware, reservationController.updateReservation);
router.delete('/:reservationId', authMiddleware, reservationController.deleteReservation);

module.exports = router;
