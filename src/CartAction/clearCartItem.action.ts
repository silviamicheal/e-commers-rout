"use server" 

import getMyToken from "@/utilities/getMyToken"

export default async function ClearCart( ){

const token = await getMyToken();
if (!token) throw new Error ("login firest");
 let res = await  fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
method:"DELETE",
headers : {
    token,
"Content-Type":"application/json"
},

    });

    let payloade = await res.json();
    return payloade; 

}