"use server";

import getMyToken from "@/utilities/getMyToken";

export default async function AddToCart(id: string) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("please login to add product");
  }

  let res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "POST",
    headers:{
      token,
      "Content-Type": "application/json",
      
    },

    body: JSON.stringify({ productId : id }),
  });console.log(res)

  let payload = await res.json();
  return payload;
}
