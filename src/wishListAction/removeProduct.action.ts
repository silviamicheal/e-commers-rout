"use server"
import getMyToken from "@/utilities/getMyToken"

export default async  function  RemoveMyWish(id:string){

    let token = await getMyToken();
    console.log(token)

    if(!token){
        throw new Error(" please login")}

let res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`, {

    method:"DELETE",
    headers:{
        token,
        'Content-Type': "application/json"
    }
 
})
   let payload = await res.json();
console.log(payload)
return payload
}

