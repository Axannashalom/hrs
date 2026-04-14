const roomModel = require('../models/Room');

const roomController = {
  createRoom: async (req, res) => {
    try {
      const { roomNumber, categoryId } = req.body;

      if (!roomNumber || !categoryId) {
        return res.status(400).json({ message: 'Room number and category ID required' });
      }

      await roomModel.createRoom(roomNumber, categoryId);

      res.status(201).json({
        message: 'Room created successfully',
        room: { roomNumber, categoryId }
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getAllRooms: async (req, res) => {
    try {
      const rooms = await roomModel.getAllRooms();
      res.json(rooms);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getRoomByNumber: async (req, res) => {
    try {
      const { roomNumber } = req.params;
      const room = await roomModel.getRoomByNumber(roomNumber);

      if (!room) {
        return res.status(404).json({ message: 'Room not found' });
      }

      res.json(room);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getAvailableRooms: async (req, res) => {
    try {
      const { checkInDate, checkOutDate } = req.query;

      if (!checkInDate || !checkOutDate) {
        return res.status(400).json({ message: 'Check-in and check-out dates required' });
      }

      const rooms = await roomModel.getAvailableRooms(checkInDate, checkOutDate);
      res.json(rooms);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  updateRoomStatus: async (req, res) => {
    try {
      const { roomNumber } = req.params;
      const { status } = req.body;

      await roomModel.updateRoomStatus(roomNumber, status);
      res.json({ message: 'Room status updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  deleteRoom: async (req, res) => {
    try {
      const { roomNumber } = req.params;
      await roomModel.deleteRoom(roomNumber);
      res.json({ message: 'Room deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getRoomCategories: async (req, res) => {
    try {
      const categories = await roomModel.getRoomCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
};

module.exports = roomController;
