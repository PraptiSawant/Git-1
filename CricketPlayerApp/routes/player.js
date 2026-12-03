
const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');

router.post('/', playerController.addPlayer);
router.get('/:name', playerController.searchPlayer);
router.put('/:id', playerController.updatePlayer);

module.exports = router;
