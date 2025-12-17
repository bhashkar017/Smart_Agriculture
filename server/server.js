const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mern240_fertilizer_mis')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

// Basic Route
app.get('/', (req, res) => {
    res.send('Smart Fertilizer Planner & Rural Housing MIS API is running');
});

// Import Routes
const authRoutes = require('./routes/auth');
const landRoutes = require('./routes/landRoutes');
const planRoutes = require('./routes/planRoutes');
const housingRoutes = require('./routes/housingRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/land', landRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/housing', housingRoutes);
app.use('/api/chat', require('./routes/chatRoutes'));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
