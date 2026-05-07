const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');

// Load environment variables
dotenv.config({ override: true });

// Database connection
const connectDB = require('./config/db');

// Error middleware
const { errorHandler, notFound } = require('./middleware/errorHandler');

// Routes
const authRoutes = require('./routes/auth');
const noteRoutes = require('./routes/notes');
const searchRoutes = require('./routes/search');
const analyticsRoutes = require('./routes/analytics');
const profileRoutes = require('./routes/profile');
const aiRoutes = require('./routes/ai');

// Connect MongoDB
connectDB();

const app = express();

// ======================
// Security Middleware
// ======================

app.use(helmet());

app.use(mongoSanitize());

// ======================
// CORS
// ======================

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
}));

// ======================
// Rate Limiting
// ======================

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: {
        success: false,
        message: 'Too many requests, please try again later'
    }
});

const authLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 10,
    message: {
        success: false,
        message: 'Too many auth attempts, please try again later'
    }
});

app.use('/api', limiter);

app.use('/api/auth/login', authLimiter);

app.use('/api/auth/register', authLimiter);

// ======================
// Body Parser
// ======================

app.use(express.json({ limit: '10mb' }));

app.use(express.urlencoded({
    extended: true,
    limit: '10mb'
}));

app.use(cookieParser());

// ======================
// Logger
// ======================

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// ======================
// Health Route
// ======================

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'NoteFlow AI API is running 🚀',
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString()
    });
});

// ======================
// API Routes
// ======================

app.use('/api/auth', authRoutes);

app.use('/api/notes', noteRoutes);

app.use('/api/search', searchRoutes);

app.use('/api/analytics', analyticsRoutes);

app.use('/api/profile', profileRoutes);

app.use('/api/ai', aiRoutes);

// ======================
// Error Middleware
// ======================

app.use(notFound);

app.use(errorHandler);

// ======================
// Start Server
// ======================

const PORT = process.env.PORT || 5004;

const server = app.listen(PORT, () => {
    console.log(`\n🚀 Server running on port ${PORT}`);
    console.log(`🌐 http://localhost:${PORT}`);
    console.log(`📡 Environment: ${process.env.NODE_ENV}\n`);
});

// ======================
// Unhandled Promise Rejection
// ======================

process.on('unhandledRejection', (err) => {
    console.error(`❌ Error: ${err.message}`);

    server.close(() => {
        process.exit(1);
    });
});

module.exports = app;