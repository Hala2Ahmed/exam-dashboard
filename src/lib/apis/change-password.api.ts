"use server"

import { API_HEADERS } from "../constants/api-header.constant"
import { RESPONSE } from "../constants/response.constant"
import { ChangePasswordFields } from "../types/auth"
import { getToken } from "../utils/manage-token"

export async function changePassword(fields: ChangePasswordFields) {
    const token = await getToken()

    if (!token?.token) {
        return RESPONSE.unauthorized
    }

    const response = await fetch(`${process.env.api}/users/change-password`, {
        method: "POST",
        body: JSON.stringify(fields),
        headers: {
            ...API_HEADERS.jsonBody,
            ...API_HEADERS.authorization(token.token),
        },
    })

    const payload: ApiResponse<null> = await response.json()
    return payload
}