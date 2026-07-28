import { Link, useNavigate } from "react-router"
import { useState, type FormEvent } from "react"
import { authInfo } from "../api/authApi"
import "../assets/css/LoginPage.scss"
import Sidebar from "../components/Sidebar"

function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    try {
      const result = await authInfo(email, password)

      localStorage.setItem("accessToken", result.access_token)
      navigate("/dashboard")
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message)
      } else {
        setError("Unknown error")
      }
    }
  }

  return (
    <main className="login-page">
      <div className="brand">
        <button className="brand__logo" onClick={() => setIsSidebarOpen((prev) => !prev)}>J</button>
        <span>JobPilot AI</span>
      </div>
    {isSidebarOpen && <Sidebar />}
      <section className="login-card">
        <div className="welcome-badge">
          WELCOME BACK
        </div>

        <div className="login-card__heading">
          <h1>Log in to JobPilot</h1>
          <p>Continue your job-search momentum</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">
            Email address

            <input
              type="email"
              id="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="alex@email.com"
              required
            />
          </label>

          <label htmlFor="password">
            Password

            <input
              type="password"
              id="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              required
            />
          </label>

          <button type="submit">Login</button>
        </form>

        <Link className="register-link" to="/register">
          New to JobPilot? Create account
        </Link>

        {error && <p className="error-message">{error}</p>}
      </section>
    </main>
  )
}

export default LoginPage