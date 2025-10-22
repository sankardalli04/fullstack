// server.js
require('dotenv').config(); // Load environment variables from .env
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');

const app = express();

// Connect Database
connectDB();

// Middleware: CORS is crucial for connecting React (port 3000) and Express (port 5000)
// The cors() middleware allows all origins by default.
app.use(cors()); 

// Middleware: Body Parser - allows us to get data in req.body
app.use(express.json({ extended: false }));

// Simple root route
app.get('/', (req, res) => res.send('Blog API Running'));

// Define Routes
app.use('/api/posts', require('./routes/postRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));