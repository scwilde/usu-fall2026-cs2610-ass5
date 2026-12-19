import { postJson } from "./apiUtils"

type RecipeId = {
  id: number
}
export type RecipeContents = {
  title: string,
  description: string,
  servings: number
}
export type Recipe = RecipeId & RecipeContents

function isRecipe(u: unknown): u is Recipe {
  console.log(u)
  return u !== null && typeof u === "object"
    && "id" in u && typeof u.id === "number"
    && "title" in u && typeof u.title === "string"
    && "description" in u && typeof u.description === "string"
    && "servings" in u && typeof u.servings === "number"
}

export async function postCreateRecipe(recipe: RecipeContents):
  Promise<
    | { status: "ok", new_recipe_id: number }
    | { status: "not logged in" }
    | { status: "api error", message: string }
    | { status: "bad response", code: number, message: string }
    | { status: "fetch error", err: unknown }
  >
{
  try {
    const res = await postJson("/api/recipes", recipe)

    switch (res.status) {
      case 200: {
        const { new_recipe_id } = await res.json()
        if (typeof new_recipe_id !== "number") {
          return {
            status: "bad response",
            code: res.status,
            message: "new_recipe_id from OK response missing or malformed"
          }
        }
        return { status: "ok", new_recipe_id }
      }
      case 401:
        return { status: "not logged in" }
      case 500:
        return { status: "api error", message: await res.text() }
      default:
        return { status: "bad response", code: res.status, message: res.statusText }
    }
  } catch (e) {
    return { status: "fetch error", err: e }
  }
}

export async function getRecipeById(recipe_id: number):
  Promise<
    | { status: "ok", recipe: Recipe }
    | { status: "not logged in" }
    | { status: "not found" }
    | { status: "api error", message: string }
    | { status: "bad response", code: number, message: string }
    | { status: "fetch error", err: unknown }
  >
{
  try {
    const res = await fetch(`/api/recipes/${recipe_id}`)

    switch (res.status) {
      case 200: {
        const recipe = await res.json()
        if (!isRecipe(recipe))
          return {
            status: "bad response",
            code: res.status,
            message: "recipe on OK response missing or malformed"
          }
        return { status: "ok", recipe }
      }
      case 401:
        return { status: "not logged in" }
      case 404:
        return { status: "not found" }
      case 500:
        return { status: "api error", message: await res.text() }
      default: {
        return { status: "bad response", code: res.status, message: res.statusText }
      }
    }
  } catch (e) {
    return { status: "fetch error", err: e }
  }
}
