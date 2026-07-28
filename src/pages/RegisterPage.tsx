import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router"
import { registerInfo } from "../api/registerApi"
import "../assets/css/LoginPage.scss"
import { authInfo } from "../api/authApi"
import Sidebar from "../components/Sidebar"

function RegisterPage() {
    const navigate = useNavigate()

    const [fullName, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirm, setConfirmPassword] = useState("")
    const [error, setError] = useState("")
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError("")

        try {
            await registerInfo(email, password, confirm, fullName)
            const loginResult = await authInfo(email, password)
            localStorage.setItem(
                "accessToken",
                loginResult.access_token
            )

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
            NEW ACCOUNT
            </div>

            <div className="login-card__heading">
            <h1>Create your account</h1>
            <p>Start building your career cockpit</p>
            </div>

            <form onSubmit={handleSubmit}>
            <label htmlFor="name">
                Full name

                <input
                type="name"
                id="name"
                value={fullName}
                onChange={(event) => setName(event.target.value)}
                placeholder="Alex Morgan"
                required
                />
            </label>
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
            <label htmlFor="confirm-password">
                Password

                <input
                type="password"
                id="confirm-password"
                value={confirm}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Confirm password"
                required
                />
            </label>

            <button type="submit">Create account</button>
            </form>

            <Link className="register-link" to="/login">
            Already have an account? Log in
            </Link>

            {error && <p className="error-message">{error}</p>}
        </section>
        </main>
    )
}

export default RegisterPage