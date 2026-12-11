
import express from 'express';

// Import user routes
import userRoutes from './routes/userRoutes.js';

const app = express();

// Middleware
app.use(express.json());


// Register user routes
app.use('/api/users', userRoutes);

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Event Ticketing System API'
    });
});

// Server port
const PORT = 3001;

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
