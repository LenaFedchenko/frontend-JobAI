import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import "../assets/css/Vacancies.scss"
import { getVacanciesInfo, type Vacancy } from "../api/vacanciesApi"

function VacanciesPage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [error, setError] = useState("")
    const [info, setInfo] = useState<Vacancy[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function loadVacancies() {
            setError("")
            setIsLoading(true)

            try {
                const vacancies = await getVacanciesInfo()

                console.log("Вакансии от backend:", vacancies)
                console.log("Количество:", vacancies.length)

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

                <button type="button" className="add-job">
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
                    <article key={item.id} className="card">
                        <div className="letter">
                            {item.title?.[0]?.toUpperCase() ?? "?"}
                        </div>

                        <div className="deco">
                            <h2>{item.title}</h2>

                            <p>
                                {item.company} · {item.location} ·{" "}
                                {item.work_format}
                            </p>
                        </div>

                        <p className="salary">
                            {item.salary !== null
                                ? `$${item.salary}`
                                : "Not specified"}
                        </p>

                        <div className="match">
                            <span>MATCH</span>
                            <strong>20%</strong>
                        </div>

                        <button type="button" className="open-button">
                            Open
                        </button>
                    </article>
                ))}
            </div>
        </main>
    )
}

export default VacanciesPage