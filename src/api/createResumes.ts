type CreatingResponse = {
    id: number,
    title: string,
    text: string,
    skills: string,
    experience: string,
    created_at: string,
    updated_at: string
}
type ErrorResponse = {
    detail?: string
}
type FunctionCreateResumes = (
    title: string,
    text: string,
    skills: string,
    experience: string
) => Promise<CreatingResponse>

export const createResumes: FunctionCreateResumes = async (title, text, skills, experience) => {
    const token = localStorage.getItem("accessToken")

    if (!token) {
        throw new Error("Пользователь не авторизован")
    }

    const response = await fetch(
        "http://127.0.0.1:8000/resumes",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                title: title,
                text: text,
                skills: skills,
                experience: experience
            })
        }
    )
    const result: CreatingResponse | ErrorResponse = await response.json()

    if (!response.ok) {
        const message =
            "detail" in result
                ? result.detail
                : "Ошибка регистрации"

        throw new Error(message || "Ошибка регистрации")
    }
    return result as CreatingResponse
}
