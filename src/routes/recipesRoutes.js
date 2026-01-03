// src/routes/recipesRoutes.js

import { Router } from 'express';
import {
  getRecipes,
  getRecipeById,
  createRecipe,
  deleteRecipe,
  updateRecipe,
} from '../controllers/recipesController.js';
import { celebrate } from 'celebrate';
import {
  createRecipeSchema,
  getRecipesSchema,
} from '../validations/recipesValidation.js';
import {
  recipeIdParamSchema,
  updateRecipeSchema,
} from '../validations/recipesValidation.js';

const router = Router();

router.get('/', (req, res) => {
  res.send('Welcome to the Recipes API');
});

router.get('/recipes', celebrate(getRecipesSchema), getRecipes);
router.get('/recipes/:recipeId', celebrate(recipeIdParamSchema), getRecipeById);
router.post('/recipes', celebrate(createRecipeSchema), createRecipe);
router.delete(
  '/recipes/:recipeId',
  celebrate(recipeIdParamSchema),
  deleteRecipe,
);
router.patch('/recipes/:recipeId', celebrate(updateRecipeSchema), updateRecipe);

export default router;
