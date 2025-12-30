// src/routes/recipesRoutes.js

import { Router } from 'express';
import {
  getRecipes,
  getRecipeById,
  createRecipe,
  deleteRecipe,
  updateRecipe,
} from '../controllers/recipesController.js';

const router = Router();

router.get('/recipes', getRecipes);
router.get('/recipes/:recipeId', getRecipeById);
router.post('/recipes', createRecipe);
router.delete('/recipes/:recipeId', deleteRecipe);
router.patch('/recipes/:recipeId', updateRecipe);

export default router;
