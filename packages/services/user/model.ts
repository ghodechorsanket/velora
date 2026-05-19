import {z} from 'zod';


export const createUserWithEmailAndPasswordInput = z.object({
    fullName: z.string().describe("Full name of the user"),
    email: z.email().describe("email address of the user"),
    password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).describe("password of the user"),
})

export type CreateUserWithEmailAndPasswordInputType = z.infer<typeof createUserWithEmailAndPasswordInput >