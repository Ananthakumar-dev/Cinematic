export { cn } from "cn"

export function appEnv() {
    const env = process.env.NODE_ENV;
    return {
        isDev: ["development", "local"].includes(env),
        isProd: ["production", "staging", "live"].includes(env)
    }
}