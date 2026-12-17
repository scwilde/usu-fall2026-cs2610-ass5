import { useState } from "react"
import { useNavigate } from "react-router"
import { useAuth } from "../contexts/AuthContext"


type FormState = {
  error?: string,
  username: string,
  password: string,
  password2: string
}

function RegisterPage() {
  const session = useAuth()
  const navigate = useNavigate()
  const [formState, setFormState] = useState<FormState>({
    username: "",
    password: "",
    password2: ""
  })
  if (session.status === "loading") return (<p>Loading...</p>)

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (formState.password !== formState.password2) {
      return setFormState({ ...formState, error: "Passwords do not match" })
    }

    const res = await session.register(formState.username, formState.password)
    if (res.is_ok) {
      return navigate("/")
    } else {
      return setFormState({...formState, error: res.msg})
    }
  }

  return (
    <div className="content">
      <form className="form" onSubmit={(e) => handleSubmit(e)}>
        <h1>Register</h1>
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
        <div className="form-entry">
          <label htmlFor="password2">Re-enter Password</label>
          <input
            id="password2"
            type="password"
            value={formState.password2}
            onChange={(e) => setFormState({...formState, password2: e.target.value})}
            required
          />
        </div>
        <button className="btn-primary">Register</button>
        <h6><em>Already have an account? Click <a href="/login">here</a> to login</em></h6>
      </form>
    </div>
  )
}

export default RegisterPage
