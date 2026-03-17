require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./src/config/database');
const userRoutes = require('./src/routes/userRoutes');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// connexion DB
connectDB();

// routes
app.use('/api/users', userRoutes);

// healthcheck
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
