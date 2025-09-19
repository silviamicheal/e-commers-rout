import * as z from "zod";


export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty("this field can not be empty")
      .min(2, " min length is 2")
      .max(10, "max length"),

    email: z.email().nonempty("this field can not be empty"),

    password: z
      .string()
      .nonempty("this field can not be empty")
      .min(6, "min length is 6 chars"),

    rePassword: z.string().nonempty("this field can not be empty"),

    phone: z.string()
      .regex(/^01[0251][0-9]{8}$/),
  })
  .refine((object) => object.password === object.rePassword, {
    path:['rePassword'],
    error: "password & rePassword not match!!",
  });
 export type registerSchemaTaype =z.infer<typeof registerSchema >