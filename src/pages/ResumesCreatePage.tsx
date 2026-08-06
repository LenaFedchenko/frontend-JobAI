import { useState, type ChangeEvent } from "react"
import * as pdfjsLib from "pdfjs-dist"
import pdfWorkerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url"
import Sidebar from "../components/Sidebar"
import { createResumes } from "../api/createResumes"
import "../assets/css/ResumesCreatePage.scss"

const textFileExtensions = [".txt", ".md", ".csv", ".json"]

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerSrc

async function readPdfText(file: File) {
    const data = new Uint8Array(await file.arrayBuffer())
    const loadingTask = pdfjsLib.getDocument({ data })
    const pdf = await loadingTask.promise
    const pages: string[] = []

    try {
        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
            const page = await pdf.getPage(pageNumber)
            const content = await page.getTextContent()
            const pageText = content.items
                .map((item) => ("str" in item ? item.str : ""))
                .join(" ")
                .trim()

            if (pageText) {
                pages.push(pageText)
            }
        }
    } finally {
        await loadingTask.destroy()
    }

    return pages.join("\n\n")
}

function ResumesCreatePage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [title, setTitle] = useState("")
    const [text, setText] = useState("")
    const [skills, setSkills] = useState("")
    const [experience, setExpirience] = useState("")
    const [error, setError] = useState("")
    const [fileName, setFileName] = useState("")
    const [info, setInfo] = useState<Awaited<
        ReturnType<typeof createResumes>
    > | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [isFileLoading, setIsFileLoading] = useState(false)

    async function handleResumeFile(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0]

        if (!file) {
            return
        }

        const loweredName = file.name.toLowerCase()
        const isPdf = loweredName.endsWith(".pdf") ||
            file.type === "application/pdf"
        const isTextFile = textFileExtensions.some((extension) =>
            loweredName.endsWith(extension),
        ) || file.type.startsWith("text/")

        setError("")
        setInfo(null)
        setFileName(file.name)

        if (!isTextFile && !isPdf) {
            setError("Загрузите PDF или текстовый файл")
            event.target.value = ""
            return
        }

        setIsFileLoading(true)

        try {
            const fileText = isPdf
                ? await readPdfText(file)
                : await file.text()

            if (!fileText.trim()) {
                setError("Не удалось найти текст в файле")
                return
            }

            setText(fileText)

            if (!title.trim()) {
                setTitle(file.name.replace(/\.[^/.]+$/, ""))
            }
        } catch {
            setError("Не удалось прочитать файл")
        } finally {
            setIsFileLoading(false)
            event.target.value = ""
        }
    }

    async function Created() {
        setError("")
        setIsLoading(true)
        
        try {
            const created = await createResumes(title, text, skills, experience)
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

    const skillList = skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean)

    return (
        <main className={`resume-create-page ${
            isSidebarOpen ? "page--sidebar-open" : ""
        }`}>
            <header className="resume-create-header">
                <button
                    type="button"
                    className="resume-create-header__logo"
                    onClick={() =>
                        setIsSidebarOpen((prev) => !prev)
                    }
                >
                    J
                </button>

                <span className="resume-create-header__brand">
                    JobPilot AI
                </span>
            </header>

            {isSidebarOpen && <Sidebar />}

            <section className="resume-create-page__content">
                <div className="resume-create-page__intro">
                    <p className="resume-create-page__eyebrow">
                        Resumes
                    </p>

                    <h1>Create resume</h1>
                </div>

                <div className="resume-create-page__grid">
                    <form
                        className="resume-create-form"
                        onSubmit={(event) => {
                            event.preventDefault()
                            Created()
                        }}
                    >
                        {isLoading && (
                            <p className="resume-create-message">
                                Loading resumes...
                            </p>
                        )}

                        {error && (
                            <p className="resume-create-message resume-create-message--error">
                                {error}
                            </p>
                        )}

                        {!isLoading && !error && info && (
                            <p className="resume-create-message">
                                Resume created
                            </p>
                        )}

                        <div className="resume-create-form__fields">
                            <label className="resume-create-form__field resume-create-form__field--wide resume-create-form__file">
                                <span>Upload resume file</span>

                                <input
                                    type="file"
                                    accept=".pdf,.txt,.md,.csv,.json,application/pdf,text/plain,text/markdown,text/csv,application/json"
                                    onChange={handleResumeFile}
                                    disabled={isLoading || isFileLoading}
                                />

                                <small>
                                    {isFileLoading
                                        ? "Reading file..."
                                        : fileName || "PDF, TXT, MD, CSV or JSON"}
                                </small>
                            </label>

                            <label className="resume-create-form__field resume-create-form__field--wide">
                                <span>Resume title</span>

                                <input
                                    type="text"
                                    name="title"
                                    value={title}
                                    placeholder="e.g. Python Developer"
                                    onChange={(event) => {
                                        setTitle(event.target.value)
                                    }}
                                />
                            </label>

                            <label className="resume-create-form__field resume-create-form__field--wide">
                                <span>Resume text</span>

                                <textarea
                                    name="text"
                                    value={text}
                                    placeholder="Short profile summary"
                                    onChange={(event) => {
                                        setText(event.target.value)
                                    }}
                                />
                            </label>

                            <label className="resume-create-form__field">
                                <span>Skills</span>

                                <input
                                    type="text"
                                    name="skills"
                                    value={skills}
                                    placeholder="React, TypeScript, API"
                                    onChange={(event) => {
                                        setSkills(event.target.value)
                                    }}
                                />
                            </label>

                            <label className="resume-create-form__field">
                                <span>Experience</span>

                                <textarea
                                    name="experience"
                                    value={experience}
                                    placeholder="Commercial experience and key projects"
                                    onChange={(event) => {
                                        setExpirience(event.target.value)
                                    }}
                                />
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="resume-create-form__submit"
                            disabled={isLoading}
                        >
                            {isLoading ? "Creating..." : "Create resume"}
                        </button>
                    </form>

                    <aside className="resume-create-preview">
                        <div className="resume-create-preview__avatar">
                            {title[0]?.toUpperCase() || "J"}
                        </div>

                        <div className="resume-create-preview__body">
                            <span className="resume-create-preview__label">
                                Preview
                            </span>

                            <h2>{title || "Resume title"}</h2>

                            <p>{text || "Short profile summary"}</p>

                            <div className="resume-create-preview__skills">
                                {skillList.length > 0 ? (
                                    skillList.map((skill, index) => (
                                        <span key={`${skill}-${index}`}>
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <span>Skills</span>
                                )}
                            </div>

                            <p className="resume-create-preview__experience">
                                {experience || "Experience"}
                            </p>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    )
}

export default ResumesCreatePage
