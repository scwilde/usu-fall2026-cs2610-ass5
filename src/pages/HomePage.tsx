import { useAuth } from "../contexts/AuthContext"

function HomePage() {
  const session = useAuth()
  if (session.status === "loading") return (<p>Loading...</p>)

  return (<></>)
}

export default HomePage
