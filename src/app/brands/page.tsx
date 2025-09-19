'use client';

import React, { useEffect, useState } from 'react';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AllBrands from '@/ActionBrands/allBrands.action';
import Image from 'next/image';

export default function Brands() {
  const [data, setdata] = useState([]);

  async function getAllBrands() {
    try {
      const res = await AllBrands();
  setdata(res.data);
      console.log(res)
    } catch (err) {
     console.log(err)
    }
  

  useEffect(() => {
    getAllBrands();
  }, []);

  return (<>
 
    <div>
      {data.length > 0 ? (
        <div className='w-full md:w-1/2 lg:w-1/4 xl:w-1/5 p-4'>
          {data.map((data) => (
            <Card key={data._id}>
              <CardHeader>
                <CardTitle> 
                 
  <Image 
  src={data.image} 
  alt={data.name} 
  width={300} 
  height={200} />

   

</CardTitle>
                <CardDescription>:{data.name
}</CardDescription>
                <CardAction>...</CardAction>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : (
        <h1 className="w-2/3 mx-auto my-12 text-center text-red-500 text-2xl font-bold">
          No products in cart.
        </h1>
      )}
      
    </div>
   </>
   );
}}
