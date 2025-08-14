import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import "../Carousel/swiper.css"

// import required modules
import { Navigation } from 'swiper/modules';


export default function Slide() {
  return (
    <>
      <div className='container'>
        <Swiper navigation={true} modules={[Navigation]} className="mySwiper"slidesPerView={2} spaceBetween={20}>
        <SwiperSlide><div className='slide slide1'></div></SwiperSlide>
        <SwiperSlide><div className='slide slide2'></div></SwiperSlide>
        <SwiperSlide><div className='slide  slide3'></div></SwiperSlide>
        <SwiperSlide><div className='slide  slide4'></div></SwiperSlide>
        <SwiperSlide><div className='slide  slide3'></div></SwiperSlide>
        <SwiperSlide><div className='slide  slide4'></div></SwiperSlide>
        
      </Swiper>
      </div>
    </>
  );
}