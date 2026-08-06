export type ApplicationInfo = {
    id: number
    user_id: number
    resume_id: number
    vacancy_id: number
    status: string
    notes: string | null
    created_at: string
    updated_at: string
}

type ErrorResponse = {
    detail?: string
}

export type ApplicationCreatePayload = {
    resume_id: number
    vacancy_id: number
    status: string
    notes: string
}

export type ApplicationUpdatePayload = {
    status?: string
    notes?: string
}

function getAccessToken() {
    const accessToken = localStorage.getItem("accessToken")

    if (!accessToken || accessToken === "undefined") {
        throw new Error("Пользователь не авторизован")
    }

    return accessToken
}

function getErrorMessage(result: ErrorResponse, fallback: string) {
    return result.detail || fallback
}

export const getApplicationsInfo = async (): Promise<ApplicationInfo[]> => {
    const accessToken = getAccessToken()

    const response = await fetch(
        "http://127.0.0.1:8000/applications/",
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        },
    )
    const result: ApplicationInfo[] | ErrorResponse = await response.json()

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                result as ErrorResponse,
                "Ошибка получения откликов",
            ),
        )
    }

    return result as ApplicationInfo[]
}

export const createApplication = async (
    application: ApplicationCreatePayload,
): Promise<ApplicationInfo> => {
    const accessToken = getAccessToken()

    const response = await fetch(
        "http://127.0.0.1:8000/applications/",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify(application),
        },
    )
    const result: ApplicationInfo | ErrorResponse = await response.json()

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                result as ErrorResponse,
                "Ошибка создания отклика",
            ),
        )
    }

    return result as ApplicationInfo
}

export const updateApplication = async (
    id: number,
    application: ApplicationUpdatePayload,
): Promise<ApplicationInfo> => {
    const accessToken = getAccessToken()

    const response = await fetch(
        `http://127.0.0.1:8000/applications/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify(application),
        },
    )
    const result: ApplicationInfo | ErrorResponse = await response.json()

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                result as ErrorResponse,
                "Ошибка обновления отклика",
            ),
        )
    }

    return result as ApplicationInfo
}

export const deleteApplication = async (id: number): Promise<void> => {
    const accessToken = getAccessToken()

    const response = await fetch(
        `http://127.0.0.1:8000/applications/${id}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        },
    )

    if (!response.ok) {
        const result: ErrorResponse = await response.json()

        throw new Error(
            getErrorMessage(result, "Ошибка удаления отклика"),
        )
    }
}
