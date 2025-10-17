require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./src/routes/auth');
const resumeRoutes = require('./src/routes/resumes');
const integrationRoutes = require('./src/routes/integration');

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

connectDB(process.env.MONGO_URI);

app.use('/api/auth', authRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/integrations', integrationRoutes);

app.get('/', (req, res) => res.json({ ok: true, message: 'Resume API running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
