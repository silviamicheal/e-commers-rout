
"use client"


import CategoryData from '@/ActionCategories\'/getCategories.acton'
import { categoryType } from '@/Types/Category.type'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import Loading from './../loading';



export default function Categories() {
  const [Categories,setCategories] = useState([])
   const [isloading, setisloading] = useState(true);

  async function cartCategories() {
    
try{
  let data = await CategoryData ();
    console.log(data)
   if (data.results == "10") {
  setCategories(data.data);
}
  }
catch(err){
console.log(err)

}
}
 
     <Loading/>

  useEffect(( )=>{
cartCategories()

  },[])

 
    
  return <>
  <div className=''>

  <div className=' container  mx-auto flex flex-wrap cursor-pointer   '>
 {Categories.length > 0 ? (

Categories.map((Categories)=>(
  
<div className=' p-2 flex justify-content-betweents '>
   <div key={Categories._id || _idx}   className=" w-[80%] mx-auto  content-center max-w-sm border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 ">
  
    <Image
            width={300}
            height={200}
              alt="test10"
              src={Categories.image}
              className="rounded-t-lg justify-center "  
              
            />

  <div className="p-5 text-center ">
   
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-yellow-500 dark:text-white">{Categories.name}</h5>

  </div>
</div> 
  </div>
 

  
 
           
         ) )
          
          
            ):(<h1>not found</h1>) }
           
  </div>
 
 </div>

  
  </>
         
}