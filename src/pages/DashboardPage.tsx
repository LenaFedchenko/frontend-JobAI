import { useEffect, useState } from "react"
import { useNavigate } from "react-router"

import Sidebar from "../components/Sidebar"
import { dashboardInfo } from "../api/dashboard"

import "../assets/css/DashboardPage.scss"

type DashboardInfo = {
    id: number
    username: string
    email: string
}

function DashboardPage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(true)
    const [info, setInfo] = useState<DashboardInfo | null>(null)

    const navigate = useNavigate()

    useEffect(() => {
        async function loadDashboard() {
            setError("")
            setIsLoading(true)

            try {
                const result = await dashboardInfo()
                setInfo(result)
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message)
                } else {
                    setError("Unknown error")
                }
            } finally {
                setIsLoading(false)
            }
        }

        loadDashboard()
    }, [])

    return (
        <main
            className={`dashboard-page ${
                isSidebarOpen ? "dashboard-page--sidebar-open" : ""
            }`}
        >
            <header className="dashboard-header">
                <div className="dashboard-brand">
                    <button
                        type="button"
                        className="dashboard-brand__logo"
                        onClick={() =>
                            setIsSidebarOpen((previous) => !previous)
                        }
                    >
                        J
                    </button>

                    <span className="dashboard-brand__name">
                        JobPilot AI
                    </span>
                </div>
            </header>

            {isSidebarOpen && <Sidebar />}

            <div className="dashboard-content">
                {isLoading && (
                    <p className="dashboard-message">
                        Loading dashboard...
                    </p>
                )}

                {error && (
                    <p className="dashboard-message dashboard-message--error">
                        {error}
                    </p>
                )}

                {!isLoading && !error && !info && (
                    <p className="dashboard-message">
                        User information not found
                    </p>
                )}

                {!isLoading && !error && info && (
                    <>
                        <section className="dashboard-welcome">

                            <h1 className="dashboard-welcome__title">
                                Welcome, {info.username}
                            </h1>

                            <p className="dashboard-welcome__description">
                                JobPilot AI helps you organize your job
                                search in one place. Save vacancies,
                                manage resumes, track applications and
                                use AI insights to find the right
                                opportunity.
                            </p>
                        </section>

                        <section className="dashboard-user">
                            <div className="dashboard-user__avatar">
                                {info.username[0]?.toUpperCase()}
                            </div>

                            <div className="dashboard-user__details">
                                <span className="dashboard-user__label">
                                    Your profile
                                </span>

                                <h2>{info.username}</h2>
                                <p>{info.email}</p>
                            </div>

                            <button
                                type="button"
                                className="dashboard-user__button"
                                onClick={() => navigate("/settings")}
                            >
                                View profile
                            </button>
                        </section>

                        <section className="dashboard-actions">
                            <div className="dashboard-actions__heading">
                                <h2>Quick actions</h2>
                                <p>
                                    Continue working on your job search
                                </p>
                            </div>

                            <div className="dashboard-actions__grid">
                                <article className="dashboard-action-card">

                                    <div>
                                        <h3>Add a vacancy</h3>

                                        <p>
                                            Save a vacancy and keep all
                                            job information in one place.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigate("/vacancies")
                                        }
                                    >
                                        Open vacancies
                                    </button>
                                </article>

                                <article className="dashboard-action-card">

                                    <div>
                                        <h3>Manage resumes</h3>

                                        <p>
                                            Create, review and update
                                            your resumes for different
                                            positions.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigate("/resumes")
                                        }
                                    >
                                        Open resumes
                                    </button>
                                </article>
                            </div>
                        </section>

                        <section className="dashboard-analysis">
                            <div className="dashboard-analysis__content">
                                <span>AI RESUME ANALYSIS</span>

                                <h2>
                                    Check how well your resume matches
                                    a vacancy
                                </h2>

                                <p>
                                    Find missing skills, improve your
                                    resume and receive personalized
                                    recommendations.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="dashboard-analysis__button"
                                onClick={() =>
                                    navigate("/analysing")
                                }
                            >
                                Analyse resume
                            </button>
                        </section>
                    </>
                )}
            </div>
        </main>
    )
}

export default DashboardPage