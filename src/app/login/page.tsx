"use client";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import React from "react";
import { Form, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { LoginSchema, LoginSchemaform } from "./../../schema/login.schema";
import { signIn } from "next-auth/react";
import { Toaster } from "@/components/ui/sonner";


export default function Register() {
  let router = useRouter();
  const form = useForm<LoginSchemaform>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginSchema),
  });

  async function handleLogin(values: LoginSchemaform) {
    let response = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/",
    });
    console.log(response);
if(response?.ok){
 toast.success("you Logedin successfully",{position:"top-center",duration:2000})
window.location.href="/"
}
else{
  toast.error(response?.error,{position:"top-center",duration:2000})
}



    //     try {
    //       let res = await axios.post(
    //         "https://ecommerce.routemisr.com/api/v1/auth/signin",
    //         values
    //       );
    //       if (res.data.message === "success") {
    //         toast.success("you Loged in successfully" , {position:"top-center",duration:3000})
    //         router.push('/')
    //       }
    //     } catch (err) {
    // toast.error(err.response.data.message, {position:"top-center",duration:3000})
    //     }
  }

  return (
    <>
      <div className="w-1/2 mx-auto my-12">
        <h1 className="text-3xl text-center font-bold my-4">Login Naw</h1>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(handleLogin)}>
            <FormField
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email:</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password:</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button className="mt-4 contain-paint w-full">Login Naw</Button>
          </form>
        </FormProvider>
      </div>
    </>
  );
}
