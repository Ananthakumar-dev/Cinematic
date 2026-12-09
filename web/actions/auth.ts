"use server"

import { authSegment, userTypes } from "@/lib/common";
import { setSession } from "@/lib/session";
import { LoginPayload } from "@/schema/login-schema"


export async function loginAction(
    loginData: LoginPayload
) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${authSegment}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
    });

    if(!response.ok) {
        throw new Error('Something went wrong!');
    }

    const result = await response.json();
    const userType = loginData.isAdmin ? userTypes.ADMIN : userTypes.USER;

    await setSession(userType, result.token);

    return result;
}