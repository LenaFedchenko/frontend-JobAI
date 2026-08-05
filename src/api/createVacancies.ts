type CreatingResponse = {
    id: number,
    title: string,
    company: string,
    description: string,
    requirements: string,
    salary: number,
    location: string,
    work_format: string,
    created_at: string,
    updated_at: string

}
type ErrorResponse = {
    detail?: string
}
type FunctionCreateVacancy = (
    title: string, 
    company: string, 
    description: string,
    requirements: string,
    salary: number,
    location: string,
    work_format: string
) => Promise<CreatingResponse>

export const createVacancy: FunctionCreateVacancy = async (title, company, description, requirements, salary, location, work_format) => {
    const token = localStorage.getItem("accessToken")

    if (!token) {
        throw new Error("Пользователь не авторизован")
    }

    const response = await fetch(
        "http://127.0.0.1:8000/vacancies",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({

                title: title,
                company: company,
                description: description,
                requirements: requirements,
                salary: salary,
                location: location,
                work_format: work_format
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
