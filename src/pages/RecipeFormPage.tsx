import { useState } from "react";
import { postCreateRecipe, type RecipeContents } from "../api/recipes";
import { useNavigate } from "react-router";

const blankRecipe: RecipeContents = {
  title: "",
  description: "",
  servings: 0,
}

type Props = { recipe: RecipeContents, formTitle: string }

type FormState = RecipeContents & { error?: string }

function RecipeFormPage({
  recipe = blankRecipe,
  formTitle = "New Recipe"
}: Props) {
  const navigate = useNavigate()
  const [formState, setFormState] = useState<FormState>(recipe)

  async function handleSave(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const res = await postCreateRecipe(formState)
    switch (res.status) {
      case "ok":
        return navigate(`/recipes/${res.new_recipe_id}`)
      case "not logged in":
        setFormState({ ...formState, error: "Not allowed to save recipe" })
        break
      case "api error":
        setFormState({ ...formState, error: `Recipes API error: ${res.message}` })
        break
      case "bad response":
        setFormState({
          ...formState,
          error: `Unknown response from recipes API: ${res.code} ${res.message}`
        })
        break
      case "fetch error":
        console.log(res.err)
        setFormState({ ...formState, error: "Error during API call" })
        break
      default: {
        const _guard: never = res
        return _guard
      }
    }
  }
  function handleCancel(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    e.preventDefault()
    setFormState({...formState, error: "Cancel button is not implemented yet"})
  }

  return (
    <form className="form" onSubmit={(e) => handleSave(e)}>
      {formState.error && (
        <div className="form-error"><p>{ formState.error }</p></div>
      )}
      <h1 className="form-title">{ formTitle }</h1>
      <div className="form-entry">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={formState.title}
          onChange={(e) => setFormState({...formState, title: e.target.value})}
          required
        />
      </div>
      <div className="form-entry">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={5}
          value={formState.description}
          onChange={(e) => setFormState({...formState, description: e.target.value})}
          required
        />
      </div>
      <div className="form-entry">
        <label htmlFor="servings">Servings</label>
        <input
          id="servings"
          type="number"
          min="0" step="1"
          value={formState.servings}
          onChange={(e) => setFormState({...formState, servings: parseInt(e.target.value)})}
        />
      </div>
      <div className="form-btns">
        <button
          className="btn-primary"
          type="button"
          onClick={(e) => handleCancel(e)}
        >Cancel</button>
        <button
          className="btn-primary"
          type="submit"
        >Save</button>
      </div>
    </form>
  )
}

export default RecipeFormPage
