const express = require('express');
const router = express.Router();
const busController = require('../controllers/busController');

router.get('/available/:seats', busController.getAvialableSeats);
router.get('/:id/bookings', busController.getAllBookingsBus);
router.post('/', busController.addBus);

module.exports = router;