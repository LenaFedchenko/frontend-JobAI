import { useParams } from "react-router"
import Sidebar from "../components/Sidebar"
import { useEffect, useState } from "react"
import type { Vacancy } from "../api/vacanciesApi"
import { getVacancyInfo } from "../api/openVacancy"
import "../assets/css/VacancyDetails.scss"

function VacancyDetailsPage() {
    const { id } = useParams()

    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [infoVac, setInfoVac] = useState<Vacancy | null>(null)
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function gettingInfo() {
            setError("")
            setIsLoading(true)

            const vacancyId = Number(id)

            if (!id || Number.isNaN(vacancyId)) {
                setError("Некорректный ID вакансии")
                setIsLoading(false)
                return
            }

            try {
                const response = await getVacancyInfo(vacancyId)
                setInfoVac(response)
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

        gettingInfo()
    }, [id])

    return (
        <main
            className={`page ${
                isSidebarOpen ? "page--sidebar-open" : ""
            }`}
        >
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

            {isLoading && (
                <p className="status-message">
                    Loading vacancy...
                </p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {!isLoading && !error && !infoVac && (
                <p className="status-message">
                    Vacancy not found
                </p>
            )}

            {!isLoading && !error && infoVac && (
                <>
                    <section className="vacancy-details__header">
                        <h1>{infoVac.title}</h1>

                        <p>
                            {infoVac.company} · {infoVac.work_format} ·{" "}
                            {infoVac.location} ·{" "}
                            {infoVac.salary !== null
                                ? `$${infoVac.salary}`
                                : "Salary not specified"}
                        </p>
                    </section>

                    <section className="vacancy-details__content">
                        <div className="vacancy-status">
                            APPLIED
                        </div>

                        <h2>About the role</h2>
                        <p>{infoVac.description}</p>

                        <h3>Core requirements</h3>

                        <div className="requirements-list">
                            {infoVac.requirements
                                .split(",")
                                .map((item, index) => (
                                    <div
                                        className="requirement-item"
                                        key={`${item}-${index}`}
                                    >
                                        {item.trim()}
                                    </div>
                                ))}
                        </div>

                        <button type="button">
                            Analyze resume match
                        </button>
                    </section>
                </>
            )}
        </main>
    )
}

export default VacancyDetailsPage