// src/validations/studentsValidation.js

import { Joi, Segments } from 'celebrate';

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
