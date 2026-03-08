const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const courseRoutes = require('./routes/courses');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Essential for reading POST body
app.use(logger);
// Custom logger middleware

// Use Routes
app.use('/', courseRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('Server is running on http://localhost:${PORT}');
});
