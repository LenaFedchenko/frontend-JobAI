type AuthResponse = {
    access_token: string
    token_type: string
}
type ErrorResponse = {
    detail?: string
}
type FunctionAuth = (email: string, password: string) => Promise<AuthResponse>

export const authInfo: FunctionAuth = async (email, password) => {
    const response = await fetch(
        "http://127.0.0.1:8000/auth/login",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        }
    )
    const result: AuthResponse | ErrorResponse = await response.json()
    if (!response.ok) {
        const message =
            "detail" in result
                ? result.detail
                : "Ошибка входа"

        throw new Error(message || "Ошибка входа")
    }
    return result as AuthResponse
}
