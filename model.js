const mongoose = require('mongoose');

const student = new mongoose.Schema({
    name: String,
    course: String,
});

const studentModel = mongoose.model('Student', student);

module.exports = studentModel;