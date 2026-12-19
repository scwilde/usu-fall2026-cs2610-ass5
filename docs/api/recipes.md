# Recipes API
## Types
### Recipe
```
id: number - Unique identifier for the recipe
title: string - Title of the recipe
description: string - Description on the recipe
servings: number - How many servings does this recipe produce
```

## Endpoints
### `GET /api/recipes`
Get a collection of all recipes
#### Returns
- 200: Logged in; gets your recipes -> Recipe[]
- 401: Not logged in
- 500: Internal server error

### `POST /api/recipes` <- Recipe
Create a new recipe
#### Returns
- 200: Recipe creation successful -> `{ new_recipe_id: number }`
- 400: Passed recipe was malformed
- 401: You are not not currently logged in
- 500: Internal server error

### `GET /api/recipes/:recipe_id`
Get the recipe with id `recipe_id`
#### Returns
- 200: Logged in, recipe exists and is yours -> Recipe
- 401: Not logged in
- 404: Recipe does not exist or does not belong to you
- 500: Internal server error

### `POST /api/recipes/:id` <- Recipe
Edit the recipe with id `id`
#### Returns
- 200: Recipe modification successful
- 400: Passed recipe is malformed
- 401: Not logged in
- 404: Recipe does not exist or does not belong to you
- 500: Internal server error

### `DELETE /api/recipes/:id`
Delete the recipe with id `id`
#### Returns
- 200: Recipe deletion successful
- 401: Not logged in
- 404: Recipe does not exist or does not belong to you
- 500: Internal server error
