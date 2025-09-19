import getAllCategories from '@/api/AllCategories'
import React from 'react'
import SingleProduct from '../SingleProduct/SingleProduct'
import getProducts from '@/api/products.api'
import { ProductType } from '@/Types/Product.type'

export default async function AllProducts() {


    let data = await getProducts()
  return (
    <div>
      <div className="container w-[80%} mx-auto my-12 ">
            <div className='flex flex-wrap'>
            {data.map((currentProduct:ProductType) => ( 
      
       <SingleProduct key={currentProduct.id} product={currentProduct}/>
      ))}
      
            </div>
          </div>
    </div>
  )
}
