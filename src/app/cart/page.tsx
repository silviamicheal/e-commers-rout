"use client";
import { get } from "http";
import { getServerSession } from "next-auth";
import React, { useEffect, useState } from "react";
import { authOptions } from "../../../auth";
import { redirect } from "next/navigation";
import getMyToken from "@/utilities/getMyToken";
import getLoggedUserCart from "@/CartAction/getUserCart.action";
import RemoveItemFromCart from "@/CartAction/removeCartItem.action";
import { toast } from "sonner";
import UpdateCartQuantity from "@/CartAction/updateCartQuantity.action";
import { Button } from "@/components/ui/button";
import ClearCart from "@/CartAction/clearCartItem.action";
import Link from "next/link";

export default function Cart() {
  const [products, setproducts] = useState([]);
  const [isloading, setisloading] = useState(true);
  const [removeDesiable, setremoveDesiable] = useState(false);
  const [updateDesiable, setupdateDesiable] = useState(false);
  const [loadingUpdate, setloadingUpdate] = useState(false);
  const [currentId, setcurrentId] = useState("");
  const [total, settotal] = useState();
  

  async function getUserCart() {
    try {
      let res = await getLoggedUserCart();

      if (res.status === "success") {
        console.log(res)
        settotal(res.data.totalCartPrice);
        setproducts(res.data.products);
        setisloading(false);
      }
    } catch (err) {
      console.log(err);
      setisloading(false);
    }
  }

  async function deleteProduct(id: string) {
    setremoveDesiable(true);
    setupdateDesiable(true)

    let res = await RemoveItemFromCart(id);
    if (res.status === "success") {
      setproducts(res.data.products);
      toast.success("product Deleted successfuly", {
        position: "top-center",
        duration: 3000,
      });
      getUserCart()
      setremoveDesiable(false);
    setupdateDesiable(false)

    } else {
      toast.error("can't delete this product now", {
        position: "top-center",
        duration: 3000,
      });
      setremoveDesiable(false);
    setupdateDesiable(false)

    }
  }

  async function updateProduct(id: string, count: string) {
    setcurrentId(id);
    setloadingUpdate(true);
    setupdateDesiable(true);
    setremoveDesiable(true);
    let res = await UpdateCartQuantity(id, count);
    console.log(res);
    if (res.status === "success") {
      setproducts(res.data.products);
      toast.success("Quantity updated successfully", {
        position: "top-center",
        duration: 3000,
      });
      getUserCart()
      setupdateDesiable(false);
      setremoveDesiable(false);

      setloadingUpdate(false);
    } else {
      toast.error("can't updated the quantity", {
        position: "top-center",
        duration: 3000,
      });
      setupdateDesiable(false);
      setremoveDesiable(false);

      setloadingUpdate(false);
    }
  }
  async function clear() {
    let res = await ClearCart();
    if (res.message === "success") {
      getUserCart();
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  if (isloading) {
    return (
      <h1 className="w-2/3 mx-auto my-12 text-center text-red-500 text-2xl font-bold">
        loading.....
      </h1>
    );
  }

  return (
    <>
      {products.length > 0 ? (
        <div className="w-2/3 mx-auto my-12">
          <div className="flex justify-end ">
            <Button
              onClick={() => clear()}
              className="cursor-pointer my-4 bg-yellow-500 "
            >
              Clear Cart 
            </Button>
          </div>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <h1 className="text-center font-bold text-3xl text-blue-400">Total Cart Price :{total}</h1>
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
                    Qty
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
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="p-4">
                      <img
                        src={product.product.imageCover}
                        className="w-16 md:w-32 max-w-full max-h-full"
                        alt="Apple Watch"
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.product.title}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <button
                          disabled={updateDesiable}
                          onClick={() =>
                            updateProduct(product.product.id, product.count - 1)
                          }
                          className="inline-flex disabled:bg-slate-300 disabled:text-white items-center justify-center p-1 me-3 
                          text-sm font-medium h-6 w-6 text-gray-500 bg-white 
                          border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100
                           focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400
                            dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600
                             dark:focus:ring-gray-700"
                          type="button"
                        >
                          <span className="sr-only">Quantity button</span>
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 18 2"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M1 1h16"
                            />
                          </svg>
                        </button>
                        <div>
                          {product.product.id === currentId ? (
                            loadingUpdate ? (
                              <i className="fas fa-spinner fa-spin"></i>
                            ) : (
                              <span>{product.count}</span>
                            )
                          ) : (
                            <span>{product.count}</span>
                          )}
                        </div>
                        <button
                          disabled={updateDesiable}
                          onClick={() =>
                            updateProduct(product.product.id, product.count + 1)
                          }
                          className="inline-flex items-center  disabled:bg-slate-300 disabled:text-white justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                          type="button"
                        >
                          <span className="sr-only">Quantity button</span>
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 18 18"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 1v16M1 9h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.price * product.count}EGP
                    </td>
                    <td className="px-6 py-4">
                      <button
                        disabled={removeDesiable}
                        onClick={() => deleteProduct(product.product.id)}
                        className="text-red-500 font-bold cursor-pointer disabled:bg-yellow-600 disabled:p-2 disabled:rounded-2xl  disabled:text-white"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="">
          <Button className="w-full bg-blue-800 text-xl ">
Check Out
          </Button>
          </Link>
        </div>
      ) : (
        <h1 className="w-2/3 mx-auto my-12 text-center text-red-500 text-2xl font-bold">
          No products in cart.
        </h1>
      )}
    </>
  );
}
