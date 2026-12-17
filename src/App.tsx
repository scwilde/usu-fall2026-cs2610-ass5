import { Routes, Route } from 'react-router'
import { useAuth } from './contexts/AuthContext'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import RegisterPage from './pages/RegisterPage'

function App() {
  const auth = useAuth()

  // switch (auth.status) {
  //   case "loading": return <p>Loading...</p>
  //   case "anonymous": return (<>
  //     <h1>Hello anonymous user!</h1>
  //     <button onClick={() => auth.login("TestUser")}>Login as TestUser</button>
  //   </>)
  //   case "auth": return (<>
  //     <h1>Hello {auth.name}!</h1>
  //     <button onClick={auth.logout}>Log out</button>
  //   </>)
  // }
  return (<>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  </>)
}

export default App
