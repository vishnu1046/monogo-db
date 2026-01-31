const express = require('express');
const router = express.Router();

const controller = require('../Controller/controller');
const logger = require('../middleware/middle');

router.get('/', logger, controller.getStudents);
router.get('/all', logger, controller.getAllStudents);
router.get('/:id', logger, controller.getStudentById);
router.post('/add', logger, controller.addStudent);
router.put('/update/:id', logger, controller.updateStudent);
router.delete('/delete/:id', logger, controller.deleteStudent);
router.validationstudent = require('../middleware/middle');

module.exports = router;