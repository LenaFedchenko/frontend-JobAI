import { useEffect, useState } from "react"

import {
    deleteResume,
    getResumesInfo,
    updateResume,
    type Resumes,
} from "../api/resumesApi"
import {
    deleteVacancy,
    getVacanciesInfo,
    updateVacancy,
    type Vacancy,
} from "../api/vacanciesApi"
import { dashboardInfo, type DashboardInfo } from "../api/dashboard"
import Sidebar from "../components/Sidebar"

import "../assets/css/SettingsPage.scss"

type ResumeDraft = {
    title: string
    text: string
    skills: string
    experience: string
}

type VacancyDraft = {
    title: string
    company: string
    description: string
    requirements: string
    salary: string
    location: string
    work_format: string
}

function getResumeDraft(resume: Resumes): ResumeDraft {
    return {
        title: resume.title,
        text: resume.text,
        skills: resume.skills,
        experience: resume.experience,
    }
}

function getVacancyDraft(vacancy: Vacancy): VacancyDraft {
    return {
        title: vacancy.title,
        company: vacancy.company,
        description: vacancy.description,
        requirements: vacancy.requirements,
        salary: String(vacancy.salary ?? ""),
        location: vacancy.location,
        work_format: vacancy.work_format,
    }
}

function shortDate(date: string) {
    return date.split("T")[0] || date
}

function SettingsPage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [user, setUser] = useState<DashboardInfo | null>(null)
    const [resumes, setResumes] = useState<Resumes[]>([])
    const [vacancies, setVacancies] = useState<Vacancy[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")
    const [activeAction, setActiveAction] = useState<string | null>(null)

    const [editingResumeId, setEditingResumeId] = useState<number | null>(null)
    const [resumeDraft, setResumeDraft] = useState<ResumeDraft | null>(null)
    const [editingVacancyId, setEditingVacancyId] = useState<number | null>(null)
    const [vacancyDraft, setVacancyDraft] = useState<VacancyDraft | null>(null)

    useEffect(() => {
        async function loadSettings() {
            setError("")
            setMessage("")
            setIsLoading(true)

            try {
                const [profile, loadedResumes, loadedVacancies] =
                    await Promise.all([
                        dashboardInfo(),
                        getResumesInfo(),
                        getVacanciesInfo(),
                    ])

                setUser(profile)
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

        loadSettings()
    }, [])

    function startResumeEdit(resume: Resumes) {
        setMessage("")
        setError("")
        setEditingVacancyId(null)
        setVacancyDraft(null)
        setEditingResumeId(resume.id)
        setResumeDraft(getResumeDraft(resume))
    }

    function startVacancyEdit(vacancy: Vacancy) {
        setMessage("")
        setError("")
        setEditingResumeId(null)
        setResumeDraft(null)
        setEditingVacancyId(vacancy.id)
        setVacancyDraft(getVacancyDraft(vacancy))
    }

    function updateResumeDraft<K extends keyof ResumeDraft>(
        field: K,
        value: ResumeDraft[K],
    ) {
        setResumeDraft((current) =>
            current ? { ...current, [field]: value } : current,
        )
    }

    function updateVacancyDraft<K extends keyof VacancyDraft>(
        field: K,
        value: VacancyDraft[K],
    ) {
        setVacancyDraft((current) =>
            current ? { ...current, [field]: value } : current,
        )
    }

    async function saveResume(id: number) {
        if (!resumeDraft) {
            return
        }

        const action = `resume-save-${id}`
        setActiveAction(action)
        setError("")
        setMessage("")

        try {
            const updated = await updateResume(id, resumeDraft)
            setResumes((current) =>
                current.map((resume) =>
                    resume.id === id ? updated : resume,
                ),
            )
            setEditingResumeId(null)
            setResumeDraft(null)
            setMessage("Resume updated")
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

    async function removeResume(id: number) {
        const action = `resume-delete-${id}`
        setActiveAction(action)
        setError("")
        setMessage("")

        try {
            await deleteResume(id)
            setResumes((current) =>
                current.filter((resume) => resume.id !== id),
            )

            if (editingResumeId === id) {
                setEditingResumeId(null)
                setResumeDraft(null)
            }

            setMessage("Resume deleted")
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

    async function saveVacancy(id: number) {
        if (!vacancyDraft) {
            return
        }

        if (vacancyDraft.salary.trim() === "") {
            setError("Введите зарплату")
            return
        }

        const salary = Number(vacancyDraft.salary)

        if (!Number.isFinite(salary)) {
            setError("Введите корректную зарплату")
            return
        }

        const action = `vacancy-save-${id}`
        setActiveAction(action)
        setError("")
        setMessage("")

        try {
            const updated = await updateVacancy(id, {
                ...vacancyDraft,
                salary,
            })
            setVacancies((current) =>
                current.map((vacancy) =>
                    vacancy.id === id ? updated : vacancy,
                ),
            )
            setEditingVacancyId(null)
            setVacancyDraft(null)
            setMessage("Vacancy updated")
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

    async function removeVacancy(id: number) {
        const action = `vacancy-delete-${id}`
        setActiveAction(action)
        setError("")
        setMessage("")

        try {
            await deleteVacancy(id)
            setVacancies((current) =>
                current.filter((vacancy) => vacancy.id !== id),
            )

            if (editingVacancyId === id) {
                setEditingVacancyId(null)
                setVacancyDraft(null)
            }

            setMessage("Vacancy deleted")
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
            className={`settings-page ${
                isSidebarOpen ? "page--sidebar-open" : ""
            }`}
        >
            <header className="settings-header">
                <button
                    type="button"
                    className="settings-header__logo"
                    onClick={() =>
                        setIsSidebarOpen((previous) => !previous)
                    }
                >
                    J
                </button>

                <span>JobPilot AI</span>
            </header>

            {isSidebarOpen && <Sidebar />}

            <section className="settings-content">
                <div className="settings-intro">
                    <p>Settings</p>
                    <h1>Your profile</h1>
                </div>

                {isLoading && (
                    <p className="settings-message">
                        Loading settings...
                    </p>
                )}

                {error && (
                    <p className="settings-message settings-message--error">
                        {error}
                    </p>
                )}

                {message && (
                    <p className="settings-message">
                        {message}
                    </p>
                )}

                {!isLoading && user && (
                    <section className="settings-user">
                        <div className="settings-user__avatar">
                            {user.username[0]?.toUpperCase()}
                        </div>

                        <div className="settings-user__info">
                            <span>User information</span>
                            <h2>{user.username}</h2>
                            <p>{user.email}</p>
                        </div>

                        <div className="settings-user__id">
                            ID: {user.id}
                        </div>
                    </section>
                )}

                {!isLoading && (
                    <>
                        <section className="settings-section">
                            <div className="settings-section__heading">
                                <h2>Resumes</h2>
                                <span>{resumes.length}</span>
                            </div>

                            {resumes.length === 0 && (
                                <p className="settings-empty">
                                    No resumes yet
                                </p>
                            )}

                            <div className="settings-list">
                                {resumes.map((resume) => (
                                    <article
                                        className="settings-card"
                                        key={resume.id}
                                    >
                                        {editingResumeId === resume.id &&
                                        resumeDraft ? (
                                            <>
                                                <div className="settings-form">
                                                    <label>
                                                        <span>Title</span>
                                                        <input
                                                            value={
                                                                resumeDraft.title
                                                            }
                                                            onChange={(event) =>
                                                                updateResumeDraft(
                                                                    "title",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>

                                                    <label>
                                                        <span>Text</span>
                                                        <textarea
                                                            value={
                                                                resumeDraft.text
                                                            }
                                                            onChange={(event) =>
                                                                updateResumeDraft(
                                                                    "text",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>

                                                    <label>
                                                        <span>Skills</span>
                                                        <input
                                                            value={
                                                                resumeDraft.skills
                                                            }
                                                            onChange={(event) =>
                                                                updateResumeDraft(
                                                                    "skills",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>

                                                    <label>
                                                        <span>Experience</span>
                                                        <textarea
                                                            value={
                                                                resumeDraft.experience
                                                            }
                                                            onChange={(event) =>
                                                                updateResumeDraft(
                                                                    "experience",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>
                                                </div>

                                                <div className="settings-actions">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            saveResume(
                                                                resume.id,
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
                                                            setEditingResumeId(
                                                                null,
                                                            )
                                                            setResumeDraft(null)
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
                                                <div className="settings-card__top">
                                                    <div>
                                                        <h3>{resume.title}</h3>
                                                        <p>{resume.text}</p>
                                                    </div>

                                                    <span>
                                                        {shortDate(
                                                            resume.created_at,
                                                        )}
                                                    </span>
                                                </div>

                                                <div className="settings-card__meta">
                                                    <span>
                                                        {resume.skills}
                                                    </span>
                                                    <span>
                                                        {resume.experience}
                                                    </span>
                                                </div>

                                                <div className="settings-actions">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            startResumeEdit(
                                                                resume,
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
                                                        className="settings-actions__delete"
                                                        onClick={() =>
                                                            removeResume(
                                                                resume.id,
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
                                ))}
                            </div>
                        </section>

                        <section className="settings-section">
                            <div className="settings-section__heading">
                                <h2>Vacancies</h2>
                                <span>{vacancies.length}</span>
                            </div>

                            {vacancies.length === 0 && (
                                <p className="settings-empty">
                                    No vacancies yet
                                </p>
                            )}

                            <div className="settings-list">
                                {vacancies.map((vacancy) => (
                                    <article
                                        className="settings-card"
                                        key={vacancy.id}
                                    >
                                        {editingVacancyId === vacancy.id &&
                                        vacancyDraft ? (
                                            <>
                                                <div className="settings-form settings-form--vacancy">
                                                    <label>
                                                        <span>Title</span>
                                                        <input
                                                            value={
                                                                vacancyDraft.title
                                                            }
                                                            onChange={(event) =>
                                                                updateVacancyDraft(
                                                                    "title",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>

                                                    <label>
                                                        <span>Company</span>
                                                        <input
                                                            value={
                                                                vacancyDraft.company
                                                            }
                                                            onChange={(event) =>
                                                                updateVacancyDraft(
                                                                    "company",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>

                                                    <label>
                                                        <span>Description</span>
                                                        <textarea
                                                            value={
                                                                vacancyDraft.description
                                                            }
                                                            onChange={(event) =>
                                                                updateVacancyDraft(
                                                                    "description",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>

                                                    <label>
                                                        <span>Requirements</span>
                                                        <input
                                                            value={
                                                                vacancyDraft.requirements
                                                            }
                                                            onChange={(event) =>
                                                                updateVacancyDraft(
                                                                    "requirements",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>

                                                    <label>
                                                        <span>Salary</span>
                                                        <input
                                                            type="number"
                                                            value={
                                                                vacancyDraft.salary
                                                            }
                                                            onChange={(event) =>
                                                                updateVacancyDraft(
                                                                    "salary",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>

                                                    <label>
                                                        <span>Location</span>
                                                        <input
                                                            value={
                                                                vacancyDraft.location
                                                            }
                                                            onChange={(event) =>
                                                                updateVacancyDraft(
                                                                    "location",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>

                                                    <label>
                                                        <span>Work format</span>
                                                        <input
                                                            value={
                                                                vacancyDraft.work_format
                                                            }
                                                            onChange={(event) =>
                                                                updateVacancyDraft(
                                                                    "work_format",
                                                                    event
                                                                        .target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                    </label>
                                                </div>

                                                <div className="settings-actions">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            saveVacancy(
                                                                vacancy.id,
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
                                                            setEditingVacancyId(
                                                                null,
                                                            )
                                                            setVacancyDraft(
                                                                null,
                                                            )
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
                                                <div className="settings-card__top">
                                                    <div>
                                                        <h3>{vacancy.title}</h3>
                                                        <p>
                                                            {vacancy.company}
                                                        </p>
                                                    </div>

                                                    <strong>
                                                        {vacancy.salary !==
                                                        null
                                                            ? `$${vacancy.salary}`
                                                            : "No salary"}
                                                    </strong>
                                                </div>

                                                <div className="settings-card__meta">
                                                    <span>
                                                        {vacancy.work_format}
                                                    </span>
                                                    <span>
                                                        {vacancy.location}
                                                    </span>
                                                </div>

                                                <p className="settings-card__text">
                                                    {vacancy.description}
                                                </p>

                                                <div className="settings-actions">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            startVacancyEdit(
                                                                vacancy,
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
                                                        className="settings-actions__delete"
                                                        onClick={() =>
                                                            removeVacancy(
                                                                vacancy.id,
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
                                ))}
                            </div>
                        </section>
                    </>
                )}
            </section>
        </main>
    )
}

export default SettingsPage
