export type Vacancy = {
    id: number
    title: string
    company: string
    description: string
    requirements: string
    salary: number | null
    location: string
    work_format: string
    created_at: string
    updated_at: string
}
type ErrorResponse = {
    detail?: string
}

export const getVacanciesInfo = async (): Promise<Vacancy[]> => {
    const accessToken = localStorage.getItem("accessToken")

    if (!accessToken || accessToken === "undefined") {
        throw new Error("Пользователь не авторизован")
    }

    const response = await fetch(
        "http://127.0.0.1:8000/vacancies",
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    )
    const result: Vacancy[] | ErrorResponse = await response.json()
    if (!response.ok) {
        const message =
            "detail" in result
                ? result.detail
                : "Ошибка получения информации"

        throw new Error(message || "Ошибка получения информации")
    }
    return result as Vacancy[]
}
