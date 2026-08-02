type RegisterResponse = {
    access_token: string
    token_type: string
}
type ErrorResponse = {
    detail?: string
}
export type FunctionRegister = (
    email: string, 
    password: string, 
    confirm: string,
    name: string) => Promise<RegisterResponse>

export const registerInfo: FunctionRegister = async (email, password, confirm, name) => {
    const response = await fetch(
        "http://127.0.0.1:8000/auth/register",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: name,
                email: email,
                password: password,
                confirm_password: confirm
            })
        }
    )
    const result: RegisterResponse | ErrorResponse = await response.json()

    // console.log("Отправляемые данные:", {
    //     full_name: name,
    //     email,
    //     password,
    //     confirm_password: confirm,
    // })

    // console.log("Ответ FastAPI:", result)
    if (!response.ok) {
        const message =
            "detail" in result
                ? result.detail
                : "Ошибка регистрации"

        throw new Error(message || "Ошибка регистрации")
    }
    return result as RegisterResponse
}
