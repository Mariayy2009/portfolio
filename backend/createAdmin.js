import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/portfolio');
    
    await User.deleteOne({ email: 'admin@example.com' });
    
    // Создаем нового
    const admin = new User({
      email: 'admin@example.com',
      password: 'admin123',
      name: 'Admin'
    });
    
    await admin.save();
    console.log(' Админ успешно создан!');
    console.log('Email: admin@example.com');
    console.log('Пароль: admin123');
    
    process.exit();
  } catch (error) {
    console.error(' Ошибка:', error);
    process.exit(1);
  }
};

createAdmin();