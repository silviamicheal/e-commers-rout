"use client";

import React from "react";
import { toast } from "sonner";
import { addedMyWish } from '@/wishListAction/addToWish.action';



export default function AddHeart({ id }: { id: string }) {

  async function checkAddHeart(id: string) {

    let res = await  addedMyWish(id);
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
      <div
       onClick={()=> checkAddHeart(id)}
        className="cursor-pointer ">
            <i   className='fa-solid fa-heart text-slate-400-300 hover:text-red-400'></i>

      </div>
       
      
    </>
  );
}
