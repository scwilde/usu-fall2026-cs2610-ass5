import { useState } from "react"
import { useNavigate } from "react-router"
import { useAuth } from "../contexts/AuthContext"


type FormState = {
  error?: string,
  username: string,
  password: string
}

function LoginPage() {
  const session = useAuth()
  const navigate = useNavigate()
  const [formState, setFormState] = useState<FormState>({username: "", password: ""})
  if (session.status === "loading") return (<p>Loading...</p>)

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const res = await session.login(formState.username, formState.password)
    if (res.is_ok) {
      return navigate("/")
    } else {
      setFormState({...formState, error: res.msg})
    }
  }

  return (
    <div className="content">
      <form className="form" onSubmit={(e) => handleSubmit(e)}>
        <h1>Login</h1>
        <div className="form-entry">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={formState.username}
            onChange={(e) => setFormState({...formState, username: e.target.value})}
            required
          />
        </div>
        <div className="form-entry">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={formState.password}
            onChange={(e) => setFormState({...formState, password: e.target.value})}
            required
          />
        </div>
        <button className="btn-primary">Login</button>
      </form>
    </div>
  )
}

export default LoginPage
