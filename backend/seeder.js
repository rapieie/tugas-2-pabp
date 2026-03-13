const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Task = require('./models/Task');
const connectDB = require('./config/db');

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Task.deleteMany();
    await User.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const user = await User.create({
      name: 'Demo User',
      email: 'demo@example.com',
      password: hashedPassword,
    });

    const tasks = [
      {
        title: 'Learn Next.js',
        description: 'Build a modern dashboard using Next.js and Tailwind CSS.',
        status: 'in-progress',
        priority: 'high',
        user: user._id,
      },
      {
        title: 'Write API tests',
        description: 'Add basic tests for authentication and task CRUD endpoints.',
        status: 'pending',
        priority: 'medium',
        user: user._id,
      },
      {
        title: 'Deploy to Heroku',
        description: 'Prepare app for deployment by adding environment variables.',
        status: 'pending',
        priority: 'low',
        user: user._id,
      },
    ];

    await Task.insertMany(tasks);

    console.log('✅ Seed data created:');
    console.log('  email: demo@example.com');
    console.log('  password: password123');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
