import React from 'react'
import Categories from './../../categories/page';
import Details from '@/app/_components/Details/Details';
import selectedProduct from '@/api/SelectedProduct';


export default async function ProductDetails({params}:{params:{id:string}}) {
let {id} = await params;

let data = await selectedProduct (id)

  return <>
 <Details data={data}/>
  </>
}
