"use client";

import { base_url } from "@/components/utlis";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiPlay,
} from "react-icons/fi";

import "swiper/css";

const ClientVideos = () => {
  const videoRefs = useRef({});
  const swiperRef = useRef(null);

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playingId, setPlayingId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchVideos = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${base_url}/all/videos/random`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (response.ok && data?.success) {
          setVideos(
            Array.isArray(data.videos)
              ? data.videos
              : []
          );
        } else {
          setVideos([]);
        }
      } catch (error) {
        if (error?.name !== "AbortError") {
          console.error("Client video error:", error);
          setVideos([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchVideos();

    return () => controller.abort();
  }, []);

  const pauseAllVideos = (reset = true) => {
    Object.values(videoRefs.current).forEach(
      (videoElement) => {
        if (!videoElement) return;

        videoElement.pause();

        if (reset) {
          videoElement.currentTime = 0;
        }
      }
    );

    setPlayingId(null);
  };

  const handleVideoPlay = async (videoId) => {
    const videoElement =
      videoRefs.current[videoId];

    if (!videoElement) return;

    pauseAllVideos();

    try {
      swiperRef.current?.autoplay?.stop();

      videoElement.muted = true;
      await videoElement.play();

      setPlayingId(videoId);
    } catch (error) {
      console.error("Video play error:", error);
    }
  };

  const handleVideoPause = (videoId) => {
    const videoElement =
      videoRefs.current[videoId];

    if (!videoElement) return;

    videoElement.pause();
    videoElement.currentTime = 0;

    setPlayingId(null);
    swiperRef.current?.autoplay?.start();
  };

  const handleVideoToggle = async (videoId) => {
    const videoElement =
      videoRefs.current[videoId];

    if (!videoElement) return;

    if (videoElement.paused) {
      await handleVideoPlay(videoId);
    } else {
      handleVideoPause(videoId);
    }
  };

  const handleSlideChange = () => {
    pauseAllVideos();
    swiperRef.current?.autoplay?.start();
  };

  if (loading) {
    return <ClientVideoSkeleton />;
  }

  if (!videos.length) {
    return null;
  }

  return (
    <section className="overflow-hidden bg-[#faf9f7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto container px-4 ">
        {/* Heading */}
        <div className="mb-8 flex items-end justify-between gap-5 sm:mb-10">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a46b49] sm:w-12" />

              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#a46b49] sm:text-xs">
                Real style stories
              </p>
            </div>

            <h2 className="font-[Cormorant] text-3xl font-semibold leading-none tracking-[-0.03em] text-zinc-900  md:text-5xl">
              Worn By You
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
              Hover over a video to see our products
              styled in motion.
            </p>
          </div>

          {/* Desktop arrows */}
          <div className="hidden items-center gap-3 sm:flex">
            <button
              type="button"
              onClick={() =>
                swiperRef.current?.slidePrev()
              }
              aria-label="Previous video"
              className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white text-zinc-900 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
            >
              <FiChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() =>
                swiperRef.current?.slideNext()
              }
              aria-label="Next video"
              className="grid h-11 w-11 place-items-center rounded-full bg-zinc-950 text-white transition hover:bg-zinc-800"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Slider */}
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={handleSlideChange}
          modules={[Autoplay]}
          loop={videos.length > 1}
          speed={800}
          grabCursor
          spaceBetween={14}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1.3,
              spaceBetween: 12,
            },
            480: {
              slidesPerView: 1.7,
              spaceBetween: 14,
            },
            640: {
              slidesPerView: 2.3,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 2.8,
              spaceBetween: 18,
            },
            1024: {
              slidesPerView: 3.5,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 4.3,
              spaceBetween: 22,
            },
          }}
          className="!overflow-visible"
        >
          {videos.map((item) => {
            const isPlaying =
              playingId === item._id;

            return (
              <SwiperSlide
                key={item._id}
                className="h-auto"
              >
                <article
                  onMouseEnter={() =>
                    handleVideoPlay(item._id)
                  }
                  onMouseLeave={() =>
                    handleVideoPause(item._id)
                  }
                  className="group relative h-full overflow-hidden rounded-[1.6rem] bg-zinc-950 shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
                >
                  {/* Video */}
                  <div
                    className="relative aspect-[9/14] cursor-pointer overflow-hidden"
                    onClick={() =>
                      handleVideoToggle(item._id)
                    }
                  >
                    <video
                      ref={(element) => {
                        if (element) {
                          videoRefs.current[item._id] =
                            element;
                        } else {
                          delete videoRefs.current[
                            item._id
                          ];
                        }
                      }}
                      src={item.video}
                      poster={item?.product?.thumbnail}
                      muted
                      playsInline
                      loop
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                      onPlay={() =>
                        setPlayingId(item._id)
                      }
                      onPause={() => {
                        setPlayingId((current) =>
                          current === item._id
                            ? null
                            : current
                        );
                      }}
                    />

                    {/* Gradient */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-black/10" />

                    {/* Play button */}
                    <div
                      className={`pointer-events-none absolute inset-0 grid place-items-center transition duration-300 ${
                        isPlaying
                          ? "scale-75 opacity-0"
                          : "scale-100 opacity-100"
                      }`}
                    >
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-zinc-950 shadow-xl backdrop-blur sm:h-16 sm:w-16">
                        <FiPlay
                          size={22}
                          className="translate-x-0.5 fill-zinc-950"
                        />
                      </span>
                    </div>

                    {/* Playing indicator */}
                    {isPlaying && (
                      <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                        Playing
                      </div>
                    )}

                    {/* Product information */}
                    <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">
                        Styled product
                      </p>

                      <div className="mt-2 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="line-clamp-2 font-[Cormorant] text-xl font-semibold capitalize leading-tight text-white sm:text-2xl">
                            {item?.product?.title ||
                              "Product video"}
                          </h3>
                        </div>

                        {item?.product?.slug && (
                          <Link
                            href={`/product/${item.product.slug}`}
                            onClick={(event) =>
                              event.stopPropagation()
                            }
                            aria-label={`View ${item.product.title}`}
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-zinc-950 transition hover:scale-105"
                          >
                            <FiArrowUpRight
                              size={17}
                            />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Mobile arrows */}
        <div className="mt-7 flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={() =>
              swiperRef.current?.slidePrev()
            }
            aria-label="Previous video"
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white"
          >
            <FiChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={() =>
              swiperRef.current?.slideNext()
            }
            aria-label="Next video"
            className="grid h-10 w-10 place-items-center rounded-full bg-zinc-950 text-white"
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClientVideos;

const ClientVideoSkeleton = () => {
  return (
    <section className="overflow-hidden bg-[#faf9f7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1450px] animate-pulse px-4 sm:px-6 lg:px-8">
        <div className="h-3 w-36 rounded bg-black/[0.06]" />
        <div className="mt-4 h-12 w-64 rounded bg-black/[0.08]" />
        <div className="mt-3 h-4 w-full max-w-md rounded bg-black/[0.05]" />

        <div className="mt-10 flex gap-4 overflow-hidden">
          {Array.from({ length: 4 }).map(
            (_, index) => (
              <div
                key={index}
                className="aspect-[9/14] w-[78%] shrink-0 rounded-[1.6rem] bg-black/[0.08] sm:w-[42%] lg:w-[23%]"
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}