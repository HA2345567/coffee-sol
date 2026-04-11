
import { z } from "zod"

export const SigninSchema = z.object({
    email: z.string(),
    password:z.string()

})
export const CreateUserSchema = z.object({
    email:z.string(),
    password:z.string(),
    phone:z.string(),
})
 