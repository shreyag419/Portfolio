import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import contactRoutes from './routes/contact.js';

// Load environmental variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable Helmet for security headers protection
app.use(helmet());

// Set allowed CORS origins
const allowedOrigins = [
  'http://localhost:5173', // Vite Dev Local Port
  'http://localhost:3000',
  process.env.CLIENT_URL   // Production Vercel App URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow localhost during dev, or standard whitelist origins
    if (!origin || allowedOrigins.includes(origin) || origin.startsWith('http://localhost:')) {
      callback(null, true);
    } else {
      callback(new Error('Blocked by CORS policy'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

// Anti-spam contact form Rate Limiter: max 5 requests per hour per IP
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: {
    success: false,
    message: 'Too many messages sent from this IP. Please try again after an hour.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Main Routes with rate limiting applied specifically to contact endpoints
app.use('/api', contactLimiter, contactRoutes);

// Backend Health Check
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'online',
    message: 'Shreya\'s Portfolio API server is active and running.'
  });
});

// Catch-all route for unhandled requests
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Resource not found: ${req.method} ${req.url}`
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Exception:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'An unexpected database or server failure occurred.'
  });
});

// Start listening
app.listen(PORT, () => {
  console.log(`Server successfully started on Port ${PORT} (Node: ${process.version})`);
});
