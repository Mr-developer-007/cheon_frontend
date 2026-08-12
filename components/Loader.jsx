"use client"
import React from 'react'

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCube, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cube";
const Loader = () => {
  return (
   <div className="h-screen flex justify-center items-center">
   <Swiper
              effect="cube"
              grabCursor={true}
              loop={true}
              autoplay={{
                delay: 700,
                disableOnInteraction: false,
              }}
              cubeEffect={{
                shadow: false,
                slideShadows: false,
                shadowOffset: 10,
                shadowScale: 0.8,
              }}
              modules={[EffectCube, Autoplay]}
              className="mySmallCubeLoad"
            >
              {["C", "H", "E", "O", "N"].map((item) => (
                <SwiperSlide
                  key={item}
                  className=" items-center justify-center bg-black text-white rounded-xl"
                >
                  <p className="text-9xl font-bold">{item}</p>
                </SwiperSlide>
              ))}
            </Swiper>
            </div>
  )
}

export default Loader
