require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../src/models/User');
const bcrypt = require('bcryptjs');

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  const users = [
    { name: 'Admin', email: 'admin@example.com', password: 'admin123', role: 'admin' },
    { name: 'Verifier', email: 'verifier@example.com', password: 'verify123', role: 'verifier' },
    { name: 'User', email: 'user@example.com', password: 'user123', role: 'user' }
  ];
  for (const u of users) {
    const existing = await User.findOne({ email: u.email });
    if (existing) continue;
    const hashed = await bcrypt.hash(u.password, 10);
    await User.create({ ...u, password: hashed });
  }
  console.log('Seed done');
  process.exit(0);
};

run();
