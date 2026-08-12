"use client";

import React, { useEffect, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { base_url } from "./utlis";
import ProductCart from "./ProductCart";

const TABS = [
  {
    id: "isFeatured",
    label: "Featured",
  },
  {
    id: "isBestSeller",
    label: "Best Sellers",
  },
  {
    id: "isNewArrival",
    label: "New Arrivals",
  },
];

const FeatureProducts = () => {
  const [activeTab, setActiveTab] = useState("isFeatured");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${base_url}/all/product/fetures/${activeTab}`,
          {
            signal: controller.signal,
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to fetch products");
        }

        setProducts(Array.isArray(result.data) ? result.data : []);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Product fetch error:", error);
          setError(error.message || "Something went wrong");
          setProducts([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, [activeTab]);

  return (
    <section className="overflow-hidden bg-[#f8f7f4] py-16 md:py-24">
      <div className="container mx-auto px-4 ">
      
        <div className="mb-9 flex gap-7 overflow-x-auto border-b border-black/10 scrollbar-hide">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 pb-4 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-black"
                    : "text-black/40 hover:text-black"
                }`}
              >
                {tab.label}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-black transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="relative">
          {loading && <ProductSkeletons />}

          {!loading && error && (
            <div className="flex min-h-64 items-center justify-center rounded-3xl border border-red-200 bg-red-50 px-6 text-center">
              <div>
                <p className="font-medium text-red-700">
                  Unable to load products
                </p>

                <p className="mt-2 text-sm text-red-500">{error}</p>
              </div>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="flex min-h-64 items-center justify-center rounded-3xl border border-black/10 bg-white px-6 text-center">
              <div>
                <p className="text-lg font-medium text-black">
                  No products available
                </p>

                <p className="mt-2 text-sm text-black/45">
                  New products will be added to this collection soon.
                </p>
              </div>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <Swiper
              key={activeTab}
              modules={[Navigation, Autoplay]}
              navigation={{
                prevEl: ".feature-products-prev",
                nextEl: ".feature-products-next",
              }}
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              loop={products.length > 4}
              grabCursor
              spaceBetween={16}
              slidesPerView={1.12}
              breakpoints={{
                480: {
                  slidesPerView: 1.45,
                  spaceBetween: 16,
                },
                640: {
                  slidesPerView: 2,
                  spaceBetween: 18,
                },
                768: {
                  slidesPerView: 2.5,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 22,
                },
                1280: {
                  slidesPerView: 4,
                  spaceBetween: 24,
                },
              }}
              className="!overflow-visible"
            >
              {products.map((product) => (
                <SwiperSlide
                  key={product._id}
                  className="!h-auto pb-4"
                >
                  <ProductCart product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        {/* Mobile controls */}
        {!loading && products.length > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3 md:hidden">
            <button
              type="button"
              aria-label="Previous products"
              className="feature-products-prev flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-black transition hover:bg-black hover:text-white"
            >
              <FiArrowLeft size={17} />
            </button>

            <button
              type="button"
              aria-label="Next products"
              className="feature-products-next flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-black transition hover:bg-black hover:text-white"
            >
              <FiArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeatureProducts;

const ProductSkeletons = () => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-[1.75rem] border border-black/[0.06] bg-white"
        >
          <div className="aspect-[4/5] animate-pulse bg-black/[0.07]" />

          <div className="space-y-4 p-5">
            <div className="h-2.5 w-20 animate-pulse rounded-full bg-black/10" />
            <div className="h-5 w-3/4 animate-pulse rounded-full bg-black/10" />
            <div className="h-4 w-full animate-pulse rounded-full bg-black/[0.06]" />
            <div className="h-11 w-full animate-pulse rounded-full bg-black/10" />
          </div>
        </div>
      ))}
    </div>
  );
};