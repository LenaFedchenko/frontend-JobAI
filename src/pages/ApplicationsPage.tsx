import { useEffect, useMemo, useState } from "react"

import {
    createApplication,
    deleteApplication,
    getApplicationsInfo,
    updateApplication,
    type ApplicationInfo,
} from "../api/applicationsApi"
import { getResumesInfo, type Resumes } from "../api/resumesApi"
import { getVacanciesInfo, type Vacancy } from "../api/vacanciesApi"
import Sidebar from "../components/Sidebar"

import "../assets/css/ApplicationsPage.scss"

type ApplicationDraft = {
    status: string
    notes: string
}

const statusOptions = [
    "applied",
    "interview",
    "offer",
    "rejected",
]

function getNoteValue(notes: string) {
    return notes.trim() || "No notes"
}

function shortDate(date: string) {
    return date.split("T")[0] || date
}

function ApplicationsPage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [applications, setApplications] = useState<ApplicationInfo[]>([])
    const [resumes, setResumes] = useState<Resumes[]>([])
    const [vacancies, setVacancies] = useState<Vacancy[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")
    const [activeAction, setActiveAction] = useState<string | null>(null)

    const [resumeId, setResumeId] = useState("")
    const [vacancyId, setVacancyId] = useState("")
    const [status, setStatus] = useState(statusOptions[0])
    const [notes, setNotes] = useState("")

    const [editingId, setEditingId] = useState<number | null>(null)
    const [draft, setDraft] = useState<ApplicationDraft | null>(null)

    const resumeById = useMemo(() => {
        return new Map(
            resumes.map((resume) => [resume.id, resume]),
        )
    }, [resumes])

    const vacancyById = useMemo(() => {
        return new Map(
            vacancies.map((vacancy) => [vacancy.id, vacancy]),
        )
    }, [vacancies])

    useEffect(() => {
        async function loadApplications() {
            setError("")
            setMessage("")
            setIsLoading(true)

            try {
                const [
                    loadedApplications,
                    loadedResumes,
                    loadedVacancies,
                ] = await Promise.all([
                    getApplicationsInfo(),
                    getResumesInfo(),
                    getVacanciesInfo(),
                ])

                setApplications(loadedApplications)
                setResumes(loadedResumes)
                setVacancies(loadedVacancies)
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

        loadApplications()
    }, [])

    async function submitApplication() {
        if (!resumeId || !vacancyId) {
            setError("Выберите резюме и вакансию")
            return
        }

        const action = "create-application"
        setActiveAction(action)
        setError("")
        setMessage("")

        try {
            const created = await createApplication({
                resume_id: Number(resumeId),
                vacancy_id: Number(vacancyId),
                status,
                notes: getNoteValue(notes),
            })

            setApplications((current) => [created, ...current])
            setResumeId("")
            setVacancyId("")
            setStatus(statusOptions[0])
            setNotes("")
            setMessage("Application created")
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            } else {
                setError("Unknown error")
            }
        } finally {
            setActiveAction(null)
        }
    }

    function startEdit(application: ApplicationInfo) {
        setError("")
        setMessage("")
        setEditingId(application.id)
        setDraft({
            status: application.status,
            notes: application.notes || "",
        })
    }

    async function saveApplication(id: number) {
        if (!draft) {
            return
        }

        const action = `save-${id}`
        setActiveAction(action)
        setError("")
        setMessage("")

        try {
            const updated = await updateApplication(id, {
                status: draft.status,
                notes: getNoteValue(draft.notes),
            })

            setApplications((current) =>
                current.map((application) =>
                    application.id === id ? updated : application,
                ),
            )
            setEditingId(null)
            setDraft(null)
            setMessage("Application updated")
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            } else {
                setError("Unknown error")
            }
        } finally {
            setActiveAction(null)
        }
    }

    async function removeApplication(id: number) {
        const action = `delete-${id}`
        setActiveAction(action)
        setError("")
        setMessage("")

        try {
            await deleteApplication(id)
            setApplications((current) =>
                current.filter((application) => application.id !== id),
            )

            if (editingId === id) {
                setEditingId(null)
                setDraft(null)
            }

            setMessage("Application deleted")
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            } else {
                setError("Unknown error")
            }
        } finally {
            setActiveAction(null)
        }
    }

    return (
        <main
            className={`applications-page ${
                isSidebarOpen ? "page--sidebar-open" : ""
            }`}
        >
            <header className="applications-header">
                <button
                    type="button"
                    className="applications-header__logo"
                    onClick={() =>
                        setIsSidebarOpen((previous) => !previous)
                    }
                >
                    J
                </button>

                <span>JobPilot AI</span>
            </header>

            {isSidebarOpen && <Sidebar />}

            <section className="applications-content">
                <div className="applications-intro">
                    <p>Applications</p>
                    <h1>Your applications</h1>
                </div>

                {isLoading && (
                    <p className="applications-message">
                        Loading applications...
                    </p>
                )}

                {error && (
                    <p className="applications-message applications-message--error">
                        {error}
                    </p>
                )}

                {message && (
                    <p className="applications-message">
                        {message}
                    </p>
                )}

                {!isLoading && (
                    <>
                        <form
                            className="applications-form"
                            onSubmit={(event) => {
                                event.preventDefault()
                                submitApplication()
                            }}
                        >
                            <label>
                                <span>Resume</span>
                                <select
                                    value={resumeId}
                                    onChange={(event) =>
                                        setResumeId(event.target.value)
                                    }
                                >
                                    <option value="">
                                        Choose resume
                                    </option>
                                    {resumes.map((resume) => (
                                        <option
                                            key={resume.id}
                                            value={resume.id}
                                        >
                                            {resume.title}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                <span>Vacancy</span>
                                <select
                                    value={vacancyId}
                                    onChange={(event) =>
                                        setVacancyId(event.target.value)
                                    }
                                >
                                    <option value="">
                                        Choose vacancy
                                    </option>
                                    {vacancies.map((vacancy) => (
                                        <option
                                            key={vacancy.id}
                                            value={vacancy.id}
                                        >
                                            {vacancy.title} -{" "}
                                            {vacancy.company}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                <span>Status</span>
                                <select
                                    value={status}
                                    onChange={(event) =>
                                        setStatus(event.target.value)
                                    }
                                >
                                    {statusOptions.map((option) => (
                                        <option
                                            key={option}
                                            value={option}
                                        >
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="applications-form__wide">
                                <span>Notes</span>
                                <textarea
                                    value={notes}
                                    placeholder="Notes"
                                    onChange={(event) =>
                                        setNotes(event.target.value)
                                    }
                                />
                            </label>

                            <button
                                type="submit"
                                disabled={activeAction !== null}
                            >
                                Create application
                            </button>
                        </form>

                        <section className="applications-section">
                            <div className="applications-section__heading">
                                <h2>All applications</h2>
                                <span>{applications.length}</span>
                            </div>

                            {applications.length === 0 && (
                                <p className="applications-empty">
                                    No applications yet
                                </p>
                            )}

                            <div className="applications-list">
                                {applications.map((application) => {
                                    const resume = resumeById.get(
                                        application.resume_id,
                                    )
                                    const vacancy = vacancyById.get(
                                        application.vacancy_id,
                                    )

                                    return (
                                        <article
                                            className="application-card"
                                            key={application.id}
                                        >
                                            {editingId ===
                                                application.id && draft ? (
                                                <>
                                                    <div className="application-edit">
                                                        <label>
                                                            <span>Status</span>
                                                            <select
                                                                value={
                                                                    draft.status
                                                                }
                                                                onChange={(
                                                                    event,
                                                                ) =>
                                                                    setDraft({
                                                                        ...draft,
                                                                        status:
                                                                            event
                                                                                .target
                                                                                .value,
                                                                    })
                                                                }
                                                            >
                                                                {statusOptions.map(
                                                                    (
                                                                        option,
                                                                    ) => (
                                                                        <option
                                                                            key={
                                                                                option
                                                                            }
                                                                            value={
                                                                                option
                                                                            }
                                                                        >
                                                                            {
                                                                                option
                                                                            }
                                                                        </option>
                                                                    ),
                                                                )}
                                                            </select>
                                                        </label>

                                                        <label>
                                                            <span>Notes</span>
                                                            <textarea
                                                                value={
                                                                    draft.notes
                                                                }
                                                                onChange={(
                                                                    event,
                                                                ) =>
                                                                    setDraft({
                                                                        ...draft,
                                                                        notes:
                                                                            event
                                                                                .target
                                                                                .value,
                                                                    })
                                                                }
                                                            />
                                                        </label>
                                                    </div>

                                                    <div className="applications-actions">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                saveApplication(
                                                                    application.id,
                                                                )
                                                            }
                                                            disabled={
                                                                activeAction !==
                                                                null
                                                            }
                                                        >
                                                            Save
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setEditingId(
                                                                    null,
                                                                )
                                                                setDraft(null)
                                                            }}
                                                            disabled={
                                                                activeAction !==
                                                                null
                                                            }
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </>
                                            ) : (
                                                <>
                                                    <div className="application-card__top">
                                                        <div>
                                                            <h3>
                                                                {vacancy
                                                                    ? vacancy.title
                                                                    : `Vacancy #${application.vacancy_id}`}
                                                            </h3>
                                                            <p>
                                                                {vacancy
                                                                    ? vacancy.company
                                                                    : "Vacancy not loaded"}
                                                            </p>
                                                        </div>

                                                        <span>
                                                            {
                                                                application.status
                                                            }
                                                        </span>
                                                    </div>

                                                    <div className="application-card__meta">
                                                        <span>
                                                            Resume:{" "}
                                                            {resume
                                                                ? resume.title
                                                                : `#${application.resume_id}`}
                                                        </span>
                                                        <span>
                                                            Created:{" "}
                                                            {shortDate(
                                                                application.created_at,
                                                            )}
                                                        </span>
                                                    </div>

                                                    <p className="application-card__notes">
                                                        {application.notes ||
                                                            "No notes"}
                                                    </p>

                                                    <div className="applications-actions">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                startEdit(
                                                                    application,
                                                                )
                                                            }
                                                            disabled={
                                                                activeAction !==
                                                                null
                                                            }
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="applications-actions__delete"
                                                            onClick={() =>
                                                                removeApplication(
                                                                    application.id,
                                                                )
                                                            }
                                                            disabled={
                                                                activeAction !==
                                                                null
                                                            }
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </>
                                            )}
                                        </article>
                                    )
                                })}
                            </div>
                        </section>
                    </>
                )}
            </section>
        </main>
    )
}

export default ApplicationsPage
