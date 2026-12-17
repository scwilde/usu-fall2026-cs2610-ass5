import { useAuth } from "../contexts/AuthContext"

function HomePage() {
  const session = useAuth()
  if (session.status === "loading") return (<p>Loading...</p>)

  return (<>
    <h1>
      Hello {
        session.status === "auth"
          ? session.username
          : (<span>anonymous user</span>)
      }!
    </h1>
    <button onClick={session.logout}>Log Out</button>
  </>)
}

export default HomePage
