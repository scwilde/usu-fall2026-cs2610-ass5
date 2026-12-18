import { Link, NavLink, useNavigate } from "react-router"
import { useAuth } from "../contexts/AuthContext"

function NavBar() {
  const auth = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await auth.logout()
    navigate("/")
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Recipe App</Link>

      <div className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/recipes">Recipes</NavLink>
        <NavLink to="/recipes/new">New Recipe</NavLink>
      </div>

      <div className="navbar-auth">
        {auth.status === "auth" && (<>
          <span>{auth.username}</span>
          <button className="btn btn-discrete" onClick={handleLogout}>Log out</button>
        </>)}
        {auth.status === "anonymous" && (<>
          <NavLink to="/login">Log in</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>)}
      </div>
    </nav>
  )
}

export default NavBar
