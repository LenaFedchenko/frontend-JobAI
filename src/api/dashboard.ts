type ErrorResponse = {
    detail?: string
}

export type DashboardInfo = {
    id: number
    username: string
    email: string
}

export const dashboardInfo = async (): Promise<DashboardInfo> => {
    const accessToken = localStorage.getItem("accessToken")

    if (!accessToken || accessToken === "undefined") {
        throw new Error("Пользователь не авторизован")
    }

    const response = await fetch(
        "http://127.0.0.1:8000/auth/me",
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    )

    const result: DashboardInfo | ErrorResponse =
        await response.json()

    if (!response.ok) {
        const message =
            "detail" in result
                ? result.detail
                : "Ошибка получения информации"

        throw new Error(
            message || "Ошибка получения информации"
        )
    }

    return result as DashboardInfo
}