const reservationModel = require('../models/Reservation');
const roomModel = require('../models/Room');

const reservationController = {
  createReservation: async (req, res) => {
    try {
      const { guestId, roomNumber, checkInDate, checkOutDate } = req.body;

      if (!guestId || !roomNumber || !checkInDate || !checkOutDate) {
        return res.status(400).json({ message: 'All fields required' });
      }

      const room = await roomModel.getRoomByNumber(roomNumber);
      if (!room) {
        return res.status(404).json({ message: 'Room not found' });
      }

      const checkIn = new Date(checkInDate);
      const checkOut = new Date(checkOutDate);
      const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      const totalCost = nights * room.PricePerNight;

      const reservationId = await reservationModel.createReservation(
        guestId,
        roomNumber,
        checkInDate,
        checkOutDate,
        totalCost
      );

      await roomModel.updateRoomStatus(roomNumber, 'Occupied');

      res.status(201).json({
        message: 'Reservation created successfully',
        reservationId,
        totalCost
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getAllReservations: async (req, res) => {
    try {
      const reservations = await reservationModel.getAllReservations();
      res.json(reservations);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getReservationById: async (req, res) => {
    try {
      const { reservationId } = req.params;
      const reservation = await reservationModel.getReservationById(reservationId);

      if (!reservation) {
        return res.status(404).json({ message: 'Reservation not found' });
      }

      res.json(reservation);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  updateReservation: async (req, res) => {
    try {
      const { reservationId } = req.params;
      const { checkInDate, checkOutDate, status } = req.body;

      const reservation = await reservationModel.getReservationById(reservationId);
      if (!reservation) {
        return res.status(404).json({ message: 'Reservation not found' });
      }

      // Recalculate total cost if dates changed
      let totalCost = reservation.TotalCost;
      if (checkInDate && checkOutDate) {
        const room = await roomModel.getRoomByNumber(reservation.RoomNumber);
        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        totalCost = nights * room.PricePerNight;
      }

      await reservationModel.updateReservation(
        reservationId,
        checkInDate || reservation.CheckInDate,
        checkOutDate || reservation.CheckOutDate,
        totalCost,
        status || reservation.Status
      );

      res.json({ message: 'Reservation updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  deleteReservation: async (req, res) => {
    try {
      const { reservationId } = req.params;
      const reservation = await reservationModel.getReservationById(reservationId);

      if (!reservation) {
        return res.status(404).json({ message: 'Reservation not found' });
      }

      // Free up the room
      await roomModel.updateRoomStatus(reservation.RoomNumber, 'Available');

      await reservationModel.deleteReservation(reservationId);
      res.json({ message: 'Reservation deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getDailyReport: async (req, res) => {
    try {
      const { date } = req.query;

      if (!date) {
        return res.status(400).json({ message: 'Date required' });
      }

      const reservations = await reservationModel.getReservationsByDateRange(date, date);
      res.json(reservations);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
};

module.exports = reservationController;
