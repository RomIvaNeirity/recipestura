// src/validations/studentsValidation.js

import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';

export const createRecipeSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(3).max(30).required(),
    ingredients: Joi.array().items(Joi.string()).required(),
    instructions: Joi.array().items(Joi.string()).required(),
    prepTimeMinutes: Joi.number().min(0),
    cookTimeMinutes: Joi.number().min(0),
    servings: Joi.number().min(1),
    difficulty: Joi.string().valid('Easy', 'Medium', 'Hard'),
    cuisine: Joi.string().trim(),
    caloriesPerServing: Joi.number().min(0),
    tags: Joi.array().items(Joi.string()),
    mealType: Joi.array().items(Joi.string()),
    image: Joi.string(),
    rating: Joi.number().min(0).max(5).default(0),
    reviewCount: Joi.number().default(0),
    userId: Joi.number(),
    onDuty: Joi.boolean(),
  }),
};

// Кастомний валідатор для ObjectId
const objectIdValidator = (value, helpers) => {
  return !isValidObjectId(value) ? helpers.message('Invalid id format') : value;
};

export const updateRecipeSchema = {
  [Segments.PARAMS]: Joi.object({
    studentId: Joi.string().custom(objectIdValidator).required(),
  }),
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(3).max(30),
    age: Joi.number().integer().min(12).max(65),
    gender: Joi.string().valid('male', 'female', 'other'),
    avgMark: Joi.number().min(2).max(12),
    onDuty: Joi.boolean(),
  }).min(1), // важливо: не дозволяємо порожнє тіло
};

// Схема для перевірки параметра recipeId
export const recipeIdParamSchema = {
  [Segments.PARAMS]: Joi.object({
    recipeId: Joi.string().custom(objectIdValidator).required(),
  }),
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(3).max(30),
  }).min(1), // важливо: не дозволяємо порожнє тіло
};

export const getRecipesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(5).max(20).default(10),
    cuisine: Joi.string().valid(
      'Italian',
      'Asian',
      'American',
      'Mexican',
      'Pakistani',
      'Mediterranean',
      'Japanese',
      'Moroccan',
      'Korean',
      'Greek',
      'Thai',
      'Indian',
      'Turkish',
      'Lebanese',
    ),
    rating: Joi.number().positive(),
    search: Joi.string().trim().allow(''),
    sortBy: Joi.string()
      .valid('_id', 'name', 'cuisine', 'mealType')
      .default('_id'),
    sortOrder: Joi.string().valid('asc', 'desc').default('asc'),
  }),
};
