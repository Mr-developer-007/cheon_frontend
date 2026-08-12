"use client"
import React from 'react'
import { useSelector } from 'react-redux'
import Link from 'next/link'

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'

// Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'

const CategorySection = () => {
  const { categories, error, loading } = useSelector(state => state.category)


  const activeCategories = categories?.filter(cat => cat.isActive) || [];


  if (loading) {
    return (
      <div className="container  mx-auto px-4 py-12 ">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse mb-8"></div>
        <div className="flex gap-6 overflow-hidden">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex flex-col items-center gap-4 animate-pulse">
              <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-gray-200 rounded-full"></div>
              <div className="h-4 w-20 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Error State
  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center text-red-500">
        <p>Failed to load categories. Please try again later.</p>
      </div>
    )
  }

  // Empty State
  if (!activeCategories.length) return null;

  return (
    <section className="bg-white py-12">
      <div className="container font-[Cormorant]  mx-auto px-4 ">
        
        {/* Section Header */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Shop by Category
            </h2>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Discover our top collections
            </p>
          </div>
          <Link 
            href="/categories" 
            className="hidden sm:block text-sm font-semibold text-blue-600 hover:text-blue-500 transition-colors"
          >
            View All &rarr;
          </Link>
        </div>

        {/* Swiper Carousel */}
        <div className="relative group">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={16}
            slidesPerView={3}
            navigation={{
              nextEl: '.swiper-button-next-cat',
              prevEl: '.swiper-button-prev-cat',
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              320: { slidesPerView: 3, spaceBetween: 12 },
              480: { slidesPerView: 4, spaceBetween: 16 },
              768: { slidesPerView: 5, spaceBetween: 20 },
              1024: { slidesPerView: 6, spaceBetween: 24 },
              1280: { slidesPerView: 7, spaceBetween: 24 },
            }}
            className="pb-4"
          >
            {activeCategories.map((category) => (
              <SwiperSlide key={category._id}>
                <Link href={`/products?cat=${category.slug}`} className="block group/card">
                  <div className="flex flex-col items-center gap-3 md:gap-4">
                    
                    {/* Image Wrapper */}
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full bg-gray-50 flex items-center justify-center overflow-hidden ring-1 ring-gray-200 group-hover/card:ring-blue-500 group-hover/card:shadow-lg transition-all duration-300">
                      <img 
                        src={category.image} 
                        alt={category.title} 
                        className="w-full h-full object-cover transform group-hover/card:scale-110 transition-transform duration-500 ease-out"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=No+Image' }}
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-xs sm:text-sm md:text-base font-medium text-gray-700 text-center capitalize group-hover/card:text-blue-600 transition-colors line-clamp-1 px-1">
                      {category.title}
                    </h3>

                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons (Visible on hover on desktop) */}
          <button className="swiper-button-prev-cat absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-gray-100 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0 hidden md:flex">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button className="swiper-button-next-cat absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-gray-100 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0 hidden md:flex">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

        </div>
        
        {/* Mobile View All Button */}
        <div className="mt-6 text-center sm:hidden">
          <Link 
            href="/categories" 
            className="inline-block px-6 py-2 rounded-full border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            View All Categories
          </Link>
        </div>

      </div>
    </section>
  )
}

export default CategorySection