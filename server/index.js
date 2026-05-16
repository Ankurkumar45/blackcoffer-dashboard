require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const insightRoutes = require('./routes/insightsRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/insights', insightRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
    })
    .catch(err => {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    });