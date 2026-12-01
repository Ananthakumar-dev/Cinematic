"use server"

import { LoginPayload } from "@/schema/login-schema"

export async function loginAction(
    loginData: LoginPayload
) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
    });

    return response.json();
}