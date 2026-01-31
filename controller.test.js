const controller = require('../Controller/controller');
const studentModel = require('../Data/model');
const mongoose = require('mongoose');

jest.mock('../Data/model');

function mockResponse() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

describe('Controller getStudents behavior (require id)', () => {
  test('GET /students returns 400 with custom message', async () => {
    const req = { originalUrl: '/students', params: {}, query: {}, path: '/' };
    const res = mockResponse();

    await controller.getStudents(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'You have not entered any ID, please enter ID to search for a person' });
  });

  test('GET /students/ returns 400 with custom message', async () => {
    const req = { originalUrl: '/students/', params: {}, query: {}, path: '/' };
    const res = mockResponse();

    await controller.getStudents(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'You have not entered any ID, please enter ID to search for a person' });
  });
});

describe('Controller getAllStudents', () => {
  test('returns 200 with student list', async () => {
    const req = {};
    const res = mockResponse();
    const sample = [{ _id: '1', name: 'A' }];

    studentModel.find.mockResolvedValue(sample);

    await controller.getAllStudents(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ message: 'Students retrieved successfully', data: sample });
  });
});

describe('Controller getStudentById', () => {
  test('invalid id -> 400', async () => {
    const req = { params: { id: 'invalid' } };
    const res = mockResponse();

    jest.spyOn(mongoose.Types.ObjectId, 'isValid').mockReturnValue(false);

    await controller.getStudentById(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid student id' });

    mongoose.Types.ObjectId.isValid.mockRestore();
  });

  test('non-existing id -> 404', async () => {
    const req = { params: { id: '507f1f77bcf86cd799439011' } };
    const res = mockResponse();

    jest.spyOn(mongoose.Types.ObjectId, 'isValid').mockReturnValue(true);
    studentModel.findById.mockResolvedValue(null);

    await controller.getStudentById(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Student not found' });

    mongoose.Types.ObjectId.isValid.mockRestore();
  });

  test('existing id -> 200 and data', async () => {
    const req = { params: { id: '507f1f77bcf86cd799439011' } };
    const res = mockResponse();

    jest.spyOn(mongoose.Types.ObjectId, 'isValid').mockReturnValue(true);
    const sample = { _id: req.params.id, name: 'Jane', course: 'Math' };
    studentModel.findById.mockResolvedValue(sample);

    await controller.getStudentById(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ message: 'Student retrieved successfully', data: sample });

    mongoose.Types.ObjectId.isValid.mockRestore();
  });
});