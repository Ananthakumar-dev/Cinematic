import { cookies } from "next/headers";
import { appEnv } from "./utils";

const sessions = {
    user: { path: "/", key: "user-session" },
    admin: { path: "/admin", key: "admin-session" }
} as const

export async function setSession(type: keyof typeof sessions, token: string ) {
    const session = sessions[type];
    const appIsLive = appEnv();

    (await cookies()).set(
        session.key, 
        token, 
        {
            httpOnly: appIsLive.isProd, 
            path: session.path,
            sameSite: "lax",
            secure: appIsLive.isProd
        }
    )
}

export async function getSession(type: keyof typeof sessions) {
    const session = sessions[type];
    return (await cookies()).get(session.key)?.value;
}

export async function deleteSession(type: keyof typeof sessions) {
    const session = sessions[type];
    (await cookies()).delete(session.key);
}