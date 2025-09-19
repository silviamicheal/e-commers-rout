"use client"
import React from 'react'
import  {Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/bundle";
import {Autoplay} from "swiper/modules";
import Image from 'next/image';
import { categoryType } from '@/Types/Category.type';


export default function CategorySwiper({data} :{data:categoryType[]}) {
    
  return (
    <div className=' mx-auto w-[80%]'>
<h1 className='text-slate-600 font-semibold my-2'> lovely Shope</h1>
          <Swiper
          spaceBetween={0}
          slidesPerView={7}
          modules={[Autoplay]}
          autoplay={{ delay: 2000 }}
        >
          {data.map((category : categoryType )=><SwiperSlide key={category._id}>
            <Image
            width={500}
            height={500}
              alt="test3"
              src={category.image}
              className="w-full object-cover h-[150px] "
              
            />
            <p className='text-center font-bold'>{category.name}</p>
          </SwiperSlide> )}
          
        </Swiper>
   
    </div>
  )
}
