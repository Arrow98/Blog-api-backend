// Load environment variables first
require('dotenv').config();

// Import dependencies
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const apiError = require('./utils/apiError');
const { globalErrHandler } = require('./utils/globalErrHandler');

// Initialize app
const app = express();

// ✅ Enable CORS for all origins
app.use(cors()); 

// Connect to database
connectDB();

// Middleware
app.use(express.json()); // Parse incoming JSON payloads

// Routes
const userRouters = require('./routes/User');
const authRouters = require('./routes/Auth');
const categoryRouters = require('./routes/Category');
const postRouters = require('./routes/Post');
const commentRouters = require('./routes/Comment');

// Routes middleware
app.use('/api/users', userRouters);
app.use('/api/auth', authRouters);
app.use('/api/categories', categoryRouters);
app.use('/api/posts', postRouters);
app.use('/api/comments', commentRouters);

// 404 error handler
app.all('*', (req, res, next) => {
  const err = new apiError(`Can't find this route ${req.originalUrl}`, 400);
  next(err);
});

// Global error handler
app.use(globalErrHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
