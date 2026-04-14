const guestModel = require('../models/Guest');

const guestController = {
  createGuest: async (req, res) => {
    try {
      const { firstName, lastName, phoneNumber, email, idNumber } = req.body;

      if (!firstName || !lastName) {
        return res.status(400).json({ message: 'First name and last name required' });
      }

      const guestId = await guestModel.createGuest(firstName, lastName, phoneNumber, email, idNumber);

      res.status(201).json({
        message: 'Guest created successfully',
        guestId,
        guest: { firstName, lastName, phoneNumber, email, idNumber }
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getAllGuests: async (req, res) => {
    try {
      const guests = await guestModel.getAllGuests();
      res.json(guests);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  getGuestById: async (req, res) => {
    try {
      const { guestId } = req.params;
      const guest = await guestModel.getGuestById(guestId);

      if (!guest) {
        return res.status(404).json({ message: 'Guest not found' });
      }

      res.json(guest);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  updateGuest: async (req, res) => {
    try {
      const { guestId } = req.params;
      const { firstName, lastName, phoneNumber, email, idNumber } = req.body;

      await guestModel.updateGuest(guestId, firstName, lastName, phoneNumber, email, idNumber);

      res.json({ message: 'Guest updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  deleteGuest: async (req, res) => {
    try {
      const { guestId } = req.params;
      await guestModel.deleteGuest(guestId);
      res.json({ message: 'Guest deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
};

module.exports = guestController;
