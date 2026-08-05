export type Resumes = {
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

export const getResumesInfo = async (): Promise<Resumes[]> => {
    const accessToken = localStorage.getItem("accessToken")

    if (!accessToken || accessToken === "undefined") {
        throw new Error("Пользователь не авторизован")
    }

    const response = await fetch(
        "http://127.0.0.1:8000/resumes",
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    )
    const result: Resumes[] | ErrorResponse = await response.json()
    if (!response.ok) {
        const message =
            "detail" in result
                ? result.detail
                : "Ошибка получения информации"

        throw new Error(message || "Ошибка получения информации")
    }
    return result as Resumes[]
}
