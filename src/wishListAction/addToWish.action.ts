"use server"
import getMyToken from "@/utilities/getMyToken"



export  async  function addedMyWish(id :string){

    let token = await getMyToken();
    console.log(token)

    if(!token){
        throw new Error(" please login")}

let res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/`, {

    method:"POST",
    headers:{
        token,
        'Content-Type': "application/json"
    },
    body : JSON.stringify({ productId :id })
 
})
   let payload = await res.json();
console.log(payload)
return payload
}

