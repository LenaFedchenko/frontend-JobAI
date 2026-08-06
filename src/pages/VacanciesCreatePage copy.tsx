import { useState } from "react"
import Sidebar from "../components/Sidebar"
import { createVacancy } from "../api/createVacancies"
import "../assets/css/VacanciesCreatePage.scss"

function VacanciesCreatePage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [title, setTitle] = useState("")
    const [company, setCompany] = useState("")
    const [description, setDescription] = useState("")
    const [requirements, setRequirements] = useState("")
    const [salary, setSalary] = useState("")
    const [location, setLocation] = useState("")
    const [work_format, setWorkFormat] = useState("")
    const [error, setError] = useState("")
    const [info, setInfo] = useState<Awaited<
        ReturnType<typeof createVacancy>
    > | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    async function Created() {
        setError("")
        setIsLoading(true)

        if (salary.trim() === "") {
            setError("Введите зарплату")
            setIsLoading(false)
            return
        }

        const salaryNumber = Number(salary)

        if (!Number.isFinite(salaryNumber)) {
            setError("Введите корректную зарплату")
            setIsLoading(false)
            return
        }
        
        try {
            const created = await createVacancy(title, company, description, requirements, salaryNumber, location, work_format)
            setInfo(created)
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
    return (
        <main className={`page vacancy-create-page ${
            isSidebarOpen ? "page--sidebar-open" : ""
        }`}>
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

            {!isLoading && !error && info && (
                <p className="status-message">
                    Vacancy created
                </p>
            )}
            <span>
                Job title
                <input
                    type="text"
                    name="title"
                    value={title}
                    placeholder="e.g. Junior Python Developer"
                    onChange={(event) => {
                        setTitle(event.target.value)
                    }}
                />
            </span>

            <span>
                Company
                <input
                    type="text"
                    name="company"
                    value={company}
                    placeholder="Enter company name"
                    onChange={(event) => {
                        setCompany(event.target.value)
                    }}
                />
            </span>

            <span>
                Job description
                <textarea
                    name="description"
                    value={description}
                    placeholder="Describe the position"
                    onChange={(event) => {
                        setDescription(event.target.value)
                    }}
                />
            </span>

            <span>
                Requirements
                <input
                    type="text"
                    name="requirements"
                    value={requirements}
                    placeholder="Enter skills and experience"
                    onChange={(event) => {
                        setRequirements(event.target.value)
                    }}
                />
            </span>

            <span>
                Salary
                <input
                    type="number"
                    name="salary"
                    value={salary}
                    placeholder="Enter monthly salary"
                    onChange={(event) => {
                        setSalary(event.target.value)
                    }}
                />
            </span>

            <span>
                Location
                <input
                    type="text"
                    name="location"
                    value={location}
                    placeholder="e.g. Dnipro, Ukraine"
                    onChange={(event) => {
                        setLocation(event.target.value)
                    }}
                />
            </span>

            <span>
                Work format
                <input
                    type="text"
                    name="work_format"
                    value={work_format}
                    placeholder="Remote, office or hybrid"
                    onChange={(event) => {
                        setWorkFormat(event.target.value)
                    }}
                />
            </span>

            <button onClick={Created}>Create vacancy</button>
        </main>
    )
}

export default VacanciesCreatePage
