const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Connection
const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
    .then(() => {
        console.log("✅ MongoDB Connected Successfully!");
    })
    .catch(err => {
        console.log("❌ MongoDB Connection Error:");
        console.error(err);
    });

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));

const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
