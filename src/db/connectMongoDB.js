// src/db/connectMongoDB.js

import mongoose from 'mongoose';
import 'dotenv/config';
import { Recipe } from '../models/recipes.js';
console.log('MONGO_URL =', process.env.MONGO_URL);

export const connectMongoDB = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;

    await mongoose.connect(mongoUrl);
    console.log('✅ MongoDB connection established successfully');
    // Гарантуємо, що індекси в БД відповідають схемі
    await Recipe.syncIndexes();
    console.log('Indexes synced successfully');
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:', error.message);
    process.exit(1); // аварійне завершення програми
  }
};
