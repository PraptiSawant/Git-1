const express = require('express');
const router = express.Router();
const userControllelr = require('../controllers/userController');

router.post('/add', userControllelr.addUser);
router.put('/update/:id', userControllelr.updateUser);
router.delete('/delete/:id', userControllelr.delUser);


module.exports = router;