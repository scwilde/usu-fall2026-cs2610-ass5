import { Routes, Route } from 'react-router'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import RegisterPage from './pages/RegisterPage'
import NavBar from './components/NavBarComp'
import RecipeFormPage from './pages/RecipeFormPage'
import RecipePage from './pages/RecipePage'

function App() {
  return (<>
    <NavBar />
    <div className="content">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/recipes">
          <Route path="new" element={<RecipeFormPage />} />
          <Route path=":recipe_id" element={<RecipePage />}></Route>
        </Route>
      </Routes>
    </div>
  </>)
}

export default App
