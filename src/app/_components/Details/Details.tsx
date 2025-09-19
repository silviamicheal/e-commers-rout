import { Button } from '@/components/ui/button'
import { ProductType } from '@/Types/Product.type'
import React from 'react'
import AddBtn from '../AddBtn/AddBtn'


export default function Details({data}:{data:ProductType}) {
  return<>
  
   <div className="container w-full lg:w[80%] mx-auto p-4 flex">
  
      <div className='w-1/4'>
      <div className='p-4'>
  <img src={data.imageCover} alt="" className='full' />
      </div>
      </div>
  
      <div className='w-3/4'>
      <div>
    <h1 className='text-2xl font-bold my-4'>
    {data.title}
  </h1>
  <p>{data.description}</p>
  <p className='text-yellow-600 my-2'>{data.category.name}</p>
  <div className='flex justify-between w-full my-4'>
      <span> {data.price} EGP</span>
      <span className=''>{data.ratingsAverage} <i className='fas fa-star text-yellow-300'></i></span>
      
     </div>
     <AddBtn id={data.id} />
  </div>
      </div>
  
    
    </div>

  </>
}
