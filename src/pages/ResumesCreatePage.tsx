import { useState } from "react"
import Sidebar from "../components/Sidebar"
import { createResumes } from "../api/createResumes"
import "../assets/css/ResumesCreatePage.scss"

function ResumesCreatePage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [title, setTitle] = useState("")
    const [text, setText] = useState("")
    const [skills, setSkills] = useState("")
    const [experience, setExpirience] = useState("")
    const [error, setError] = useState("")
    const [info, setInfo] = useState<Awaited<
        ReturnType<typeof createResumes>
    > | null>(null)
    const [isLoading, setIsLoading] = useState(false)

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
