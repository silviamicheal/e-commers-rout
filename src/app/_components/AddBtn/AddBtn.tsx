"use client";
import AddToCart from "@/CartAction/addToCart.action";
import { Button } from "@/components/ui/button";
import React from "react";
import { toast } from "sonner";
export default function AddBtn({ id }: { id: string }) {

  async function checkAddProduct(id: string) {
    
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
        onClick={()=> checkAddProduct(id)}
        className="cursor-pointer bg-amber-700 w-full"
      >
        Add To Cart
      </Button>
    </>
  );
}
