require("dotenv").config();

const express = require('express');
require('./Data/mongo'); // connect to MongoDB

const app = express();
app.use(express.json());

const authRoutes = require('./router/authrouter');
app.use('/auth', authRoutes);

const studentRouter = require('./router/router');
app.use('/students', studentRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});

// Express error handler to log unhandled errors
app.use((err, req, res, next) => {
  console.error('Unhandled express error:', err);
  res.status(500).json({ error: err && err.message ? err.message : 'Internal Server Error' });
});

// Capture uncaught/unhandled errors to help debugging
process.on('uncaughtException', (err) => {
  console.error('uncaughtException', err);
});
process.on('unhandledRejection', (reason) => {
  console.error('unhandledRejection', reason);
});

app.use(express.json());
const jwt = require('jsonwebtoken');

app.get('/profile', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ message: 'Authorization token missing' });
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        res.json({ 
          message: "access granted to profile", 
          user: decoded 
        });
    }
    catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
});