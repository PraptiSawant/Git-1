const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');

router.post('/', courseController.addCourse);
router.post('/addStudent', courseController.addStudentToCouses);

module.exports = router;