"use server";

import getMyToken from "@/utilities/getMyToken";

export default async function AllBrands() {
  const token = await getMyToken();

  if (!token) {
    throw new Error("please login to add product");
  }

  let res = await fetch("https://ecommerce.routemisr.com/api/v1/brands", {
    method: "GET",
    headers:{
     token,
      "Content-Type": "application/json",
      
    },

    
  });

  let payload = await res.json();
  return payload;
}
