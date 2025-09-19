"use client";
import Wishlist from "@/app/wishList/page";
import AddToCart from "@/CartAction/addToCart.action";
import { Button } from "@/components/ui/button";
import LoggedMyWish from "@/wishListAction/loggedToWishList.action";
import RemoveMyWish from "@/wishListAction/removeProduct.action";
import getUserWish from "@/wishListAction/loggedToWishList.action";

import React, { useState } from "react";
import { toast } from "sonner";
export default function AddBtnW({ id }: { id: string }) {
 const [data, setdata] = useState([]);

  async function checkAddData(id: string) {
    
    
    let res = await  AddToCart(id);
    console.log(res);
    
    if (res.status === "success") {
      toast.success("Product Added successfully", {
        position: "top-center",
        duration: 4000,
      });

    
      }
      else{
        toast.error("can not add this product", {
        position: "top-center",
        duration: 4000})
    }
    
  }



  return (
    <>
                        <Button
       onClick={ () => {
          AddToCart(id);        
                     
       }}
       className="bg-yellow-500 hover:bg-yellow-700 text-white my-4"
     >
       Add To Cart
     </Button>
    </>
  );
}
