import z, { email } from "zod";

export const RegisterSchema = z.object({
    name: z.string().trim().min(3),
    email: z.email(),
    password: z
        .string()
        .trim()
        .min(8)
        .max(100)
        .regex(/[A-Z]/, "password must include atleast one uppercase")
        .regex(/[a-z]/, "password must include atleast one lower case")
        .regex(/[0-9]/, "password must include atleast one digit"),
});

export const LoginSchema = z.object({
    email: z.email(),
    password: z.string(),
});

export type LoginInput = z.infer<typeof LoginSchema>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
