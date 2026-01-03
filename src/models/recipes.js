// src/models/student.js

import { Schema, model } from 'mongoose';

const recipeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    ingredients: {
      type: [String],
      required: true,
    },

    instructions: {
      type: [String],
      required: true,
    },

    prepTimeMinutes: {
      type: Number,
      min: 0,
    },

    cookTimeMinutes: {
      type: Number,
      min: 0,
    },

    servings: {
      type: Number,
      min: 1,
    },

    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
    },

    cuisine: {
      type: String,
      trim: true,
    },

    caloriesPerServing: {
      type: Number,
      min: 0,
    },

    tags: {
      type: [String],
      default: [],
    },

    mealType: {
      type: [String],
      default: [],
    },

    image: {
      type: String,
    },

    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },

    reviewCount: {
      type: Number,
      default: 0,
    },

    userId: {
      type: Number, // або ObjectId якщо будуть користувачі
    },

    onDuty: {
      type: Boolean,
      default: false,
    },

    externalId: {
      type: Number, // ← замість "id" з dummyjson
      unique: true,
      sparse: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Додаємо текстовий індекс: кажемо MongoDB,
// що по полю name можна робити $text
recipeSchema.index(
  { name: 'text' },
  {
    name: 'RecipeTextIndex',
    weights: { name: 10 },
    default_language: 'english',
  },
);
export const Recipe = model('Recipe', recipeSchema);
