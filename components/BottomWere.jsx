"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import "swiper/css";

import ProductCard from "./ProductCart";
import { getBottomWere } from "./Store/bottomWereSlice";

const BottomWere = () => {
  const dispatch = useDispatch();
  const [swiperInstance, setSwiperInstance] = useState(null);

  const {
    bottomWereProducts = [],
    loading,
    error,
  } = useSelector((state) => state.bottom);

  useEffect(() => {
    if (bottomWereProducts.length === 0) {
      dispatch(getBottomWere());
    }
  }, [dispatch, bottomWereProducts.length]);

  if (loading) {
    return <BottomWereSkeleton />;
  }

  if (error) {
    return (
      <section className="bg-[#faf9f7] px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-[1450px] rounded-[2rem] border border-red-100 bg-red-50 px-6 py-12 text-center">
          <p className="text-sm font-semibold text-red-600">
            {error}
          </p>

          <button
            type="button"
            onClick={() => dispatch(getBottomWere())}
            className="mt-5 rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-zinc-800"
          >
            Try again
          </button>
        </div>
      </section>
    );
  }

  if (!bottomWereProducts.length) {
    return null;
  }

  return (
    <section className="overflow-hidden bg-[#faf9f7] py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="mx-auto  container px-4 ">
        {/* Heading */}
        <div className="mb-8 flex items-end justify-between gap-5 sm:mb-10 md:mb-12">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a46b49] sm:w-12" />

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a46b49] sm:text-xs">
                Curated collection
              </p>
            </div>

            <h2 className="font-[Cormorant] text-4xl font-semibold leading-none tracking-[-0.03em] text-zinc-900  md:text-5xl">
              Bottom Wear
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
              Discover refined bottom wear designed with modern fits,
              premium comfort and effortless everyday styling.
            </p>
          </div>

          {/* Desktop controls */}
          <div className="hidden items-center gap-3 sm:flex">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous products"
              className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white text-zinc-900 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white md:h-12 md:w-12"
            >
              <FiChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next products"
              className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white text-zinc-900 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white md:h-12 md:w-12"
            >
              <FiChevronRight size={20} />
            </button>

            <Link
              href="/products?type=bottom-wear"
              className="ml-2 flex items-center gap-2 border-b border-zinc-950 pb-1 text-xs font-bold uppercase tracking-[0.15em] text-zinc-950 transition hover:border-[#a46b49] hover:text-[#a46b49]"
            >
              View all
              <FiArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* Slider */}
        <Swiper
          onSwiper={setSwiperInstance}
          modules={[Autoplay]}
          loop={bottomWereProducts.length > 1}
          speed={800}
          spaceBetween={14}
          grabCursor
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,

            // Makes Bottom Wear move opposite to Top Wear
            reverseDirection: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1.18,
              spaceBetween: 12,
            },
            480: {
              slidesPerView: 1.55,
              spaceBetween: 14,
            },
            640: {
              slidesPerView: 2.15,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 2.5,
              spaceBetween: 18,
            },
            1024: {
              slidesPerView: 3.15,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 22,
            },
          }}
          className="bottom-wear-swiper !overflow-visible"
        >
          {bottomWereProducts.map((product) => (
            <SwiperSlide
              key={product._id}
              className="h-auto"
            >
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Mobile controls */}
        <div className="mt-8 flex items-center justify-between sm:hidden">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous products"
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white text-zinc-900 transition active:scale-95"
            >
              <FiChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next products"
              className="grid h-10 w-10 place-items-center rounded-full bg-zinc-950 text-white transition active:scale-95"
            >
              <FiChevronRight size={18} />
            </button>
          </div>

          <Link
            href="/bottom-wear"
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-900"
          >
            View all
            <FiArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BottomWere;

const BottomWereSkeleton = () => {
  return (
    <section className="bg-[#faf9f7] py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="h-3 w-32 rounded-full bg-black/[0.07]" />

          <div className="mt-4 h-12 w-60 rounded-xl bg-black/[0.08]" />

          <div className="mt-3 h-4 w-full max-w-md rounded-full bg-black/[0.05]" />

          <div className="mt-10 flex gap-5 overflow-hidden">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="w-[85%] shrink-0 overflow-hidden rounded-[1.8rem] bg-white sm:w-[48%] lg:w-[24%]"
              >
                <div className="aspect-[3/4] bg-black/[0.06]" />

                <div className="p-5">
                  <div className="h-3 w-20 rounded-full bg-black/[0.06]" />

                  <div className="mt-4 h-7 w-4/5 rounded-lg bg-black/[0.07]" />

                  <div className="mt-3 h-4 w-full rounded-full bg-black/[0.05]" />

                  <div className="mt-6 h-6 w-28 rounded-lg bg-black/[0.07]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};