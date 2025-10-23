// server.js
require('dotenv').config(); // Load environment variables from .env
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');

const app = express();

// Define allowed origins for enhanced security
// IMPORTANT: Add your deployed frontend URL here when available!
const allowedOrigins = [
    'http://localhost:3000',
    // ✅ FIXED: The URL must be a string enclosed in quotes
    'https://fullstack-2-ho88.onrender.com' 
];

// Connect Database
connectDB();

// Middleware: Body Parser - allows us to get data in req.body
app.use(express.json({ extended: false }));

// 🚀 Configured CORS Middleware
app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (like mobile apps or curl requests)
        // Also allow the request if the origin is explicitly in the allowed list
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.log(`CORS Blocked: Origin ${origin} not allowed`);
            callback(new Error('Not allowed by CORS'), false);
        }
    },
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
}));

// Simple root route
app.get('/', (req, res) => res.send('Blog API Running'));

// Define Routes
app.use('/api/posts', require('./routes/postRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));