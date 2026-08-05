import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { getResumesInfo, type Resumes } from "../api/resumesApi"
import Sidebar from "../components/Sidebar"

function ResumesPage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [error, setError] = useState("")
    const [info, setInfo] = useState<Resumes[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        async function loadResumes() {
            setError("")
            setIsLoading(true)

            try {
                const resumes = await getResumesInfo()
                setInfo(resumes)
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

        loadResumes()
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
                    <h1>Resumes</h1>
                    <p>
                        Create, manage and update your resumes.
                    </p>
                </div>

                <button type="button" className="add-job" onClick={() => navigate("/resumes/create")}>
                    Add resume
                </button>
            </div>

            <div className="inp__container">
                <input
                    type="text"
                    placeholder="⌕ Search resumes by title or skills..."
                />
            </div>

            {isLoading && (
                <p className="status-message">
                    Loading resumes...
                </p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {!isLoading && !error && info.length === 0 && (
                <p className="status-message">
                    No resumes yet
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
                            <p>{item.text}</p>
                        </div>
                    </div>

                    <div className="job-card__meta">
                        <span>{item.skills}</span>
                        <span>{item.experience}</span>
                    </div>

                    <p className="job-card__description">
                        {item.created_at}
                    </p>

                    <div className="job-card__actions">
                        <button
                            type="button"
                            onClick={() => navigate(`/resumes/${item.id}`)}
                        >
                            Open
                        </button>

                        <button type="button">
                            Edit
                        </button>

                        <button type="button">
                            Delete
                        </button>
                    </div>
                    </article>
                ))}
            </div>
        </main>
    )
}

export default ResumesPage