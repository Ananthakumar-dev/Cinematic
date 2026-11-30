import z from "zod";

const signupFormShema = z.object({
    name: z.string(),
    email: z.string().email({message: "Please enter a valid email address"}),
    password: z.string().min(6, {message: "Please enter minimum of 6 characters long"}),
    confirmPassword: z.string().min(6, {message: "Please enter minimum of 6 characters long"})
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export type SignupFormInput = z.infer<typeof signupFormShema>

export default signupFormShema;

