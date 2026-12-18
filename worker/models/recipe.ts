export type RecipeId = {
  id: number
}
export function isRecipeId(u: unknown): u is RecipeId {
  return u !== null && typeof u === "object"
    && "id" in u && typeof u.id === "number"
}

export type RecipeContents = {
  title: string,
  description: string,
  // TODO This number being negative is meaningless and would cause an error in the DB
  // TODO Make this number invariant as always being positive
  servings: number,
}
export function isRecipeContents(u: unknown): u is RecipeContents {
  return u !== null && typeof u === "object"
    && "title" in u && typeof u.title === "string"
    && "description" in u && typeof u.description === "string"
    && "servings" in u && typeof u.servings === "number"
}

export type Recipe = RecipeContents & RecipeId
export function isRecipe(u: unknown): u is Recipe {
  return isRecipeId(u) && isRecipeContents(u)
}
