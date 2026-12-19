import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getRecipeById, type Recipe } from "../api/recipes";
// import { getRecipe, type Recipe } from "../api/recipes";

type PageState =
  | { status: "loading" }
  | { status: "error", msg: string }
  | { status: "loaded", recipe: Recipe }

function RecipePage() {
  const params = useParams()
  const recipe_id = Number(params.recipe_id)
  const [pageState, setPageState] = useState<PageState>({ status: "loading" })

  useEffect(() => {
    async function fetchRecipe() {
      if (!Number.isInteger(recipe_id))
        return setPageState({ status: "error", msg: "Recipe not found" })

      console.log(recipe_id)
      const res = await getRecipeById(recipe_id)
      switch (res.status) {
        case "ok":
          setPageState({ status: "loaded", recipe: res.recipe })
          break
        case "not logged in":
          setPageState({ status: "error", msg: "You need to log in to view recipes" })
          break
        case "not found":
          setPageState({ status: "error", msg: "Recipe not found" })
          break
        case "api error":
          setPageState({ status: "error", msg: `Recipes API error: ${res.message}` })
          break
        case "bad response":
          setPageState({
            status: "error",
            msg: `Unknown response from recipes API: ${res.code} ${res.message}`
          })
          break
        case "fetch error":
          console.log(res.err)
          setPageState({ status: "error", msg: "Error during API call" })
          break
        default: {
          const _guard: never = res
          return _guard
        }
      }
    }
    fetchRecipe()
  }, [recipe_id])

  switch (pageState.status) {
    case "loading":
      return (<p>Loading...</p>)
    case "error":
      return (
        <div className="recipe">
          <p className="error">{pageState.msg}</p>
          <Link to="/">Back</Link>
        </div>
      )
    case "loaded": {
      const { recipe } = pageState
      return (
        <article className="recipe-full">
          <h1>{recipe.title}</h1>
          <h6>Serves {recipe.servings}</h6>
          <p>{recipe.description}</p>
        </article>
      )
    }
  }
}

export default RecipePage
