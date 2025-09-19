"use server" 
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";


export default async function getMyToken() {
 const cookieStore = await cookies();  
  const decodedToken = cookieStore.get("next-auth.session-token")?.value;
  

  if (!decodedToken) return null;

  const token = await decode({
    token: decodedToken,
    secret: process.env.NEXTAUTH_SECRET!,
  });
console.log(token)
  return token?.token;
}



