"use client";

import { Button } from "@/components/ui/button";
import LoggedMyWish from "@/wishListAction/loggedToWishList.action";
import React, { useEffect, useState } from "react";
import AddBtn from "../_components/AddBtn/AddBtn";
import RemoveMyWish from "@/wishListAction/removeProduct.action";
import { toast } from 'sonner';
import Loading from './../loading';
import AddBtnW from "../_components/AddBtnFromWish/AddBtnW";
import AddToCart from "@/CartAction/addToCart.action";

export default function Wishlist() {
  const [data, setdata] = useState([]);
  const [isloading, setisloading] = useState(true);
   
   const [previousData, setPreviousData] = useState([]);
    const [updateDesiable, setupdateDesiable] = useState(false);

  async function getUserWish() {
    try {
      let res = await LoggedMyWish();
      console.log(res);

      if (res.status === "success") {
        setdata(res.data);
        setisloading(false);
      }
    } catch (err) {
      console.log(err);

      setisloading(false);
    }
  }

 async function deleteDataWish(id: string) {
   
   
    let res = await RemoveMyWish(id);
    setPreviousData(data)
    
    if (res.status === "success") {
      
      getUserWish();
      setdata(res.data);
      console.log(data);
      toast.success("product Deleted successfuly", {
        position: "top-center",
        duration: 3000,
      });

      
   
    } else {
       
      toast.error("can't delete this product now", {
        position: "top-center",
        duration: 3000,
      });
      

    }
  }



  useEffect(() => {
    getUserWish();
  }, []);


  if (isloading ){

    return <h1 className="text-center text-3xl font-bold my-12 text-green-500">
         Loading.....
        </h1>
  }

  return (
    <>
      {data.length > 0 ? (
        <div className="w-2/3 mx-auto my-12">
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-16 py-3">
                    Image
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3">
                
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {data.map((data,idx) => (
                  <tr key={data.id || data._id || idx}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="p-4">
                      <img
                        src={data.imageCover}
                         className="w-16 md:w-32 max-w-full max-h-full"
                        alt=""
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {data.title}
                    </td>
                    
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {data.price} EGP
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => deleteDataWish(data.id)}
                        className=" cursor-pointer font-medium text-red-600 dark:text-red-500 hover:underline"
                      >
                        Remove
                        <div>
                            <AddBtnW id={data.id}   />
                        </div>
                        
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <h1 className="text-center text-3xl font-bold my-12 text-red-500">
          No product Aaded yet !
        </h1>
      )}
    </>
  );
}
