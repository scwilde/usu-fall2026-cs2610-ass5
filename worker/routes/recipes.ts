import { Hono } from "hono";

import type { AppEnv } from "../types/appEnv.ts";
import { isRecipeContents } from "../models/recipe.ts";
import { HTTPException } from "hono/http-exception";

const recipesRoute = new Hono<AppEnv>()

recipesRoute.post("/", async (c) => {
  const query = c.env.ass5_d1_dev.prepare(`
    INSERT INTO recipes (title, description, servings, owned_by)
    VALUES (?1, ?2, ?3, ?4)
    RETURNING id
  `)

  const session = c.get("session")
  if (!session) throw new HTTPException(401)

  const new_recipe = await c.req.json()
  if (!isRecipeContents(new_recipe)) throw new HTTPException(400)

  const new_recipe_id = await query.bind(
    new_recipe.title,
    new_recipe.description,
    new_recipe.servings,
    session.user.id,
  ).first<number>("id")
  return c.json({ new_recipe_id })
})

recipesRoute.get("/:recipe_id", async (c) => {
  const query = c.env.ass5_d1_dev.prepare(`
    SELECT id, title, description, servings
    FROM recipes
    WHERE
      id = ?1
      AND
      owned_by = ?2
  `)

  const recipe_id = Number(c.req.param("recipe_id"))
  if (isNaN(recipe_id)) throw new HTTPException(404)

  const session = c.get("session")
  if (!session) throw new HTTPException(401)

  const recipe = await query.bind(recipe_id, session.user.id).first()
  if (!recipe) throw new HTTPException(404)

  return c.json(recipe)
})

export default recipesRoute
