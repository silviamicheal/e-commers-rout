import { get } from "http";

export default async function getProducts() {
  let response = await fetch("https://ecommerce.routemisr.com/api/v1/products",{
    method :"GET",
    cache : "no-store"
  });
  let { data } = await response.json();


  return data;

}