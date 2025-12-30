// src/controllers/recipesController.js

import { Recipe } from '../models/recipes.js';
import createHttpError from 'http-errors';

// Отримати список усіх рецептів
export const getRecipes = async (req, res) => {
  const recipes = await Recipe.find();
  console.log(recipes);
  res.status(200).json(recipes);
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
