import * as z from "zod";


export const LoginSchema = z
  .object({
    email: z.email().nonempty("this field can not be empty"),

    password: z
      .string()
      .nonempty("this field can not be empty")
      .min(6, "min length is 6 chars"),


  })
  
 export type LoginSchemaform =z.infer<typeof LoginSchema >