/* Authentication functions for the user */

import { z } from "zod";

export const UpdatePasswordSchema = z
    .object({
        password: z.string().min(8, { message: "Password must be at least 8 characters long" }),
        confirmPassword: z.string().min(8, { message: "Password must be at least 8 characters long" })
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    })
