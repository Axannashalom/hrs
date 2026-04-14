const express = require('express');
const roomController = require('../controllers/roomController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, roomController.createRoom);
router.get('/', authMiddleware, roomController.getAllRooms);
router.get('/available', authMiddleware, roomController.getAvailableRooms);
router.get('/categories', authMiddleware, roomController.getRoomCategories);
router.get('/:roomNumber', authMiddleware, roomController.getRoomByNumber);
router.put('/:roomNumber/status', authMiddleware, roomController.updateRoomStatus);
router.delete('/:roomNumber', authMiddleware, roomController.deleteRoom);

module.exports = router;