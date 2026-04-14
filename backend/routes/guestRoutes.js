const express = require('express');
const guestController = require('../controllers/guestController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, guestController.createGuest);
router.get('/', authMiddleware, guestController.getAllGuests);
router.get('/:guestId', authMiddleware, guestController.getGuestById);
router.put('/:guestId', authMiddleware, guestController.updateGuest);
router.delete('/:guestId', authMiddleware, guestController.deleteGuest);

module.exports = router;
