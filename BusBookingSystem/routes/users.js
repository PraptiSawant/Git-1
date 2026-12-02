const express = require('express');
const router = express.Router();
const userControllelr = require('../controllers/userController');

router.get('/', userControllelr.getAllUsers);
router.get('/:id/bookings', userControllelr.getAllBookingsUser);
router.post('/', userControllelr.addUser);
router.put('/update/:id', userControllelr.updateUser);
router.delete('/delete/:id', userControllelr.delUser);


module.exports = router;