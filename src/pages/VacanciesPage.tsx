import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import "../assets/css/Vacancies.scss"
import { getVacanciesInfo, type Vacancy } from "../api/vacanciesApi"
import { useNavigate } from "react-router"

function VacanciesPage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [error, setError] = useState("")
    const [info, setInfo] = useState<Vacancy[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        async function loadVacancies() {
            setError("")
            setIsLoading(true)

            try {
                const vacancies = await getVacanciesInfo()
                setInfo(vacancies)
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

        loadVacancies()
    }, [])

    return (
        <main className={`page ${isSidebarOpen ? "page--sidebar-open" : ""}`}>
            <div className="brand">
                <button
                    type="button"
                    className="brand__logo"
                    onClick={() =>
                        setIsSidebarOpen((prev) => !prev)
                    }
                >
                    J
                </button>

                <span>JobPilot AI</span>
            </div>

            {isSidebarOpen && <Sidebar />}

            <div className="container">
                <div className="small">
                    <h1>Jobs</h1>
                    <p>
                        Search, compare and prioritize every opportunity.
                    </p>
                </div>

                <button type="button" className="add-job" onClick={() => navigate(`/vacancies/create`)}>
                    Add job
                </button>
            </div>

            <div className="inp__container">
                <input
                    type="text"
                    placeholder="⌕ Search jobs, companies, locations…"
                />
            </div>

            {isLoading && (
                <p className="status-message">
                    Loading vacancies...
                </p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {!isLoading && !error && info.length === 0 && (
                <p className="status-message">
                    No vacancies yet
                </p>
            )}

            <div className="vacancies-list">
            {info.map((item) => (
                <article className="job-card" key={item.id}>
                    <div className="job-card__header">
                        <div className="job-card__logo">
                            {item.title?.[0]?.toUpperCase() ?? "?"}
                        </div>

                        <div className="job-card__heading">
                            <h2>{item.title}</h2>
                            <p>{item.company}</p>
                        </div>

                        <p className="job-card__salary">
                            {item.salary !== null
                                ? `$${item.salary}`
                                : "Salary not specified"}
                        </p>
                    </div>

                    <div className="job-card__meta">
                        <span>{item.work_format}</span>
                        <span>{item.location}</span>
                    </div>

                    <p className="job-card__description">
                        {item.description}
                    </p>

                    <div className="job-card__requirements">
                        <strong>Requirements:</strong>
                        <span>{item.requirements}</span>
                    </div>

                    <div className="job-card__footer">
                        <div className="job-card__actions">
                            <button type="button">
                                Save
                            </button>

                            <button type="button">
                                ⊖ Hide
                            </button>
                        </div>

                        <div className="job-card__right">
                            <div className="job-card__match">
                                <span>Match</span>
                                <strong>20%</strong>
                            </div>

                                <button
                                    type="button"
                                    className="job-card__open"
                                    onClick={() => navigate(`/vacancies/${item.id}`)}
                                >
                                    Open
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    )
}

export default VacanciesPage