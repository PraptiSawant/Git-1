const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookingController');

router.post('/', bookController.addBooking);

module.exports = router;