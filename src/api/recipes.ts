import { postJson } from "./apiUtils"

export type Recipe = {
  id: number | null
  title: string,
  description: string,
  servings: number
}

export async function postCreateRecipe(recipe: Recipe):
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
          return { status: "bad response", code: res.status, message: "new_recipe_id from OK response missing or malformed" }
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
