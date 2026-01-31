 const student = require('../Data/model');
const mongoose = require('mongoose');

exports.addStudent = async (req, res) => {
    const { name, course } = req.body;
    try {
        const newStudent = new student({ name, course });
        await newStudent.save();
        res.status(201).json({
            message: 'Student added successfully',
            data: newStudent});
    } 
    catch (error) 
    {
        res.status(500).json({ message: 'Error adding student',
            error: error.message });
    }
};
exports.getStudents = async (req, res) => {
    console.log('getStudents called', { params: req.params, query: req.query, originalUrl: req.originalUrl });

    // Require an ID for GET. If no ID is supplied (either `/students` or `/students/`), return a helpful 400 error
    if (req.originalUrl === '/students' || req.originalUrl === '/students/') {
        return res.status(400).json({ message: 'You have not entered any ID, please enter ID to search for a person' });
    }

    // If user intentionally provides a query string (e.g., ?name=...), you can adapt here. For now we always require an ID.
    return res.status(400).json({ message: 'You have not entered any ID, please enter ID to search for a person' });
};

exports.getAllStudents = async (req, res) => {
    console.log('getAllStudents called');
    try {
        const students = await student.find();
        res.status(200).json({ message: 'Students retrieved successfully', data: students });
    } catch (error) {
        console.error('getAllStudents error', error);
        res.status(500).json({ message: 'Error retrieving students', error: error.message });
    }
};

exports.getStudentById = async (req, res) => {
    console.log('getStudentById called', { id: req.params.id });
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid student id' });
    }
    try {
        const stud = await student.findById(req.params.id);
        if (!stud) return res.status(404).json({ message: 'Student not found' });
        res.status(200).json({ message: 'Student retrieved successfully', data: stud });
    } catch (error) {
        console.error('getStudentById error', error);
        res.status(500).json({ message: 'Error retrieving student', error: error.message });
    }
};

exports.updateStudent = async (req, res) => {
    console.log('updateStudent called', { id: req.params.id, body: req.body });
    try {
        const updated = await student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ message: 'Student not found' });
        res.status(200).json({ message: 'Student updated', data: updated });
    } catch (error) {
        console.error('updateStudent error', error);
        res.status(500).json({ message: error.message });
    }
};


exports.deleteStudent = async (req, res) => {
    try {
        const deleted = await student.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Student not found' });
        res.status(200).json({ message: 'Student deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};