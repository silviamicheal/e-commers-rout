"use client";
import React from 'react'
import logo from"../../../../public/images/freshcart-logo.svg"
import Link from 'next/link';
import { signOut, useSession } from "next-auth/react"
import { ca } from 'zod/v4/locales';




export default function Navbar() {

  
  const { data: session, status } = useSession()


function logout(){
signOut({callbackUrl:"/login"})

}

  return (
<>
<nav className='bg-amber-400 text-white'>
    <div className="container w-full lg:w-[80%] mx-auto p-4 flex flex-col lg:flex-row gap-4  justify-between items-center">
       <div className="left">
        <ul className='flex gap-2 lg:gap-6 items-center'>
            <li className='text-2xl flex'>
             <Link href="/"><i className="fa-solid fa-cart-shopping"></i>Freshcart</Link>  </li>
            <li><Link href="/">Home</Link></li> 
            <li><Link href="/wishList">Wishlist</Link></li>
            {session && <li><Link href="/cart">Cart</Link></li>}       
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/categories">Categories</Link></li>
            <li><Link href="/brands">Brands</Link></li>
        </ul>
       </div>
       <div className="right">
        <ul className='flex gap-4'>
          {!session? <>
           
            <li><i className="fab fa-facebook-f"></i></li>
            <li><i className="fa-brands fa-twitter"></i></li>
            <li><i className="fa-brands fa-instagram"></i></li>
            <li><i className="fa-brands fa-tiktok"></i></li>
            <li><i className="fa-brands fa-linkedin"></i></li>
            <li><Link href="/register">Register</Link></li>
            <li><Link href="/login">Login</Link></li>
            
           </>: <>
           <li><span onClick={logout} className='cursor-pointer'>logout</span></li>
            {session && <li>Hi {session?.user.name}</li>}
           </>}
        
          
        </ul>
        </div>    
        
    </div>
</nav>
</>      
   
  )
}
