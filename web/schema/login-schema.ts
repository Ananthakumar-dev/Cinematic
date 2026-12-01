import * as z from "zod";

const loginSchema = z.object({
    email: z.string().email({ message: "Please enter a valid email address" }),
    password: z.string().min(6, {message: "Please enter minimum of 6 characters long"})
})

export type loginFormInput = z.infer<typeof loginSchema>;

export interface LoginPayload extends loginFormInput {
    isAdmin: boolean
}

export default loginSchema;