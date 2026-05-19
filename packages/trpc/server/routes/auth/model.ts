import {z} from 'zod';

export const createUserWithEmailAndPasswordInputModel = z.object({
    fullName: z.string().describe("Full name of the user"),
    email: z.email().describe("email address of the user"),
    password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).describe("password of the user"),
})
export const createUserWithEmailAndPasswordOutputModel = z.object({
    id: z.string().describe("ID of the created user")
})