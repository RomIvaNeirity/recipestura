// src/controllers/recipesController.js

import { Recipe } from '../models/recipes.js';
import createHttpError from 'http-errors';

// Отримати список усіх рецептів
export const getRecipes = async (req, res) => {
  // Отримуємо пара метри пагінації
  const {
    page = 1,
    perPage = 10,
    cuisine,
    rating,
    // Отримуємо значення параметрів сортування
    // дефолтне сортування по _id
    sortBy = '_id',
    sortOrder = 'asc',
  } = req.query;

  const skip = (page - 1) * perPage;

  // Створюємо базовий запит до колекції
  const recipesQuery = Recipe.find();

  // Будуємо фільтр
  if (cuisine) {
    recipesQuery.where('cuisine').equals(cuisine);
  }
  if (rating) {
    recipesQuery.where('rating').gte(rating);
  }

  // Виконуємо одразу два запити паралельно
  const [totalItems, recipes] = await Promise.all([
    recipesQuery.clone().countDocuments(),
    recipesQuery
      .skip(skip)
      .limit(perPage)
      .sort({ [sortBy]: sortOrder }),
  ]);

  // Обчислюємо загальну кількість «сторінок»
  const totalPages = Math.ceil(totalItems / perPage);

  res.status(200).json({
    page,
    perPage,
    totalItems,
    totalPages,
    recipes,
  });
};

// Отримати одного рецепт за id
export const getRecipeById = async (req, res, next) => {
  const { recipeId } = req.params;
  const recipe = await Recipe.findById(recipeId);

  if (!recipe) {
    next(new Error('Recipe not found'));
    return;
  }

  res.status(200).json(recipe);
};

export const createRecipe = async (req, res) => {
  const recipe = await Recipe.create(req.body);
  res.status(201).json(recipe);
};

export const deleteRecipe = async (req, res, next) => {
  const { recipeId } = req.params;
  const recipe = await Recipe.findOneAndDelete({
    _id: recipeId,
  });

  if (!recipe) {
    next(createHttpError(404, 'Recipe not found'));
    return;
  }

  res.status(200).json(recipe);
};

export const updateRecipe = async (req, res, next) => {
  const { recipeId } = req.params;

  const recipe = await Recipe.findOneAndUpdate(
    { _id: recipeId }, // Шукаємо по id
    req.body,
    { new: true }, // повертаємо оновлений документ
  );

  if (!recipe) {
    next(createHttpError(404, 'Recipe not found'));
    return;
  }

  res.status(200).json(recipe);
};
