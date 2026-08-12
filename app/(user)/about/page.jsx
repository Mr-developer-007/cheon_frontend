"use client";

import React from "react";
import {
  FiArrowUpRight,
  FiHeart,
  FiStar,
  FiFeather,
  FiScissors,
  FiShield,
  FiTruck,
  FiRefreshCw,
} from "react-icons/fi";

const AboutPage = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-24">

          {/* Text */}
          <div className="max-w-2xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              <FiHeart />
              Our Story
            </div>

            <h1 className="text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Tradition
              <br />
              <span className="font-medium">
                Reimagined.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-neutral-600 sm:text-lg">
              Cheon is a modern clothing brand created for women who love
              timeless style, thoughtful details, and the beauty of tradition
              interpreted for today.
            </p>

            <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-500">
              We believe clothing should not simply follow trends. It should
              express who you are, make you feel confident, and remain
              meaningful long after the moment has passed.
            </p>

          </div>

          {/* Visual */}
          <div className="relative">

            <div className="aspect-[4/5] overflow-hidden bg-neutral-100">

              <img
                src="/images/about-hero.jpg"
                alt="Cheon fashion collection"
                className="h-full w-full object-cover"
              />

            </div>

            <div className="absolute -bottom-5 -left-5 hidden w-52 bg-white p-5 shadow-xl sm:block">

              <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                Cheon
              </p>

              <p className="mt-2 text-sm leading-6 text-neutral-700">
                Designed with intention.
                <br />
                Made to be remembered.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          BRAND INTRO
      ===================================================== */}
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 lg:py-28">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
            What We Believe
          </p>

          <h2 className="mt-5 text-3xl font-light tracking-tight sm:text-4xl lg:text-5xl">
            Clothing is more than
            <br />
            <span className="font-medium">
              what you wear.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
            It is how you carry yourself, how you celebrate your individuality,
            and how you connect with the moments that matter.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-neutral-500">
            At Cheon, we create pieces that bring together contemporary
            silhouettes, graceful details, and the richness of Indian-inspired
            fashion.
          </p>

        </div>
      </section>


      {/* =====================================================
          OUR PHILOSOPHY
      ===================================================== */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

          <div className="mb-14 max-w-2xl">

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
              Our Philosophy
            </p>

            <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
              Thoughtful design,
              <br />
              <span className="font-medium">
                effortless expression.
              </span>
            </h2>

          </div>


          <div className="grid grid-cols-1 gap-px overflow-hidden border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-4">

            <div className="bg-white p-7 sm:p-8">

              <FiFeather className="text-2xl text-neutral-800" />

              <h3 className="mt-8 text-lg font-semibold">
                Timeless
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                Designs created to remain beautiful beyond fleeting fashion
                trends.
              </p>

            </div>


            <div className="bg-white p-7 sm:p-8">

              <FiScissors className="text-2xl text-neutral-800" />

              <h3 className="mt-8 text-lg font-semibold">
                Thoughtful
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                Every silhouette, fabric, and detail is considered with
                intention.
              </p>

            </div>


            <div className="bg-white p-7 sm:p-8">

              <FiStar className="text-2xl text-neutral-800" />

              <h3 className="mt-8 text-lg font-semibold">
                Refined
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                A balance between contemporary simplicity and traditional
                elegance.
              </p>

            </div>


            <div className="bg-white p-7 sm:p-8">

              <FiHeart className="text-2xl text-neutral-800" />

              <h3 className="mt-8 text-lg font-semibold">
                Personal
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                Clothing designed to become part of your own story.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          STORY IMAGE + TEXT
      ===================================================== */}
      <section className="border-y border-neutral-200 bg-neutral-50">

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-2">

          {/* Image */}
          <div className="aspect-[4/3] overflow-hidden">

            <img
              src="/images/about-story.jpg"
              alt="Cheon craftsmanship"
              className="h-full w-full object-cover"
            />

          </div>


          {/* Content */}
          <div className="px-6 py-16 sm:px-10 lg:px-16 lg:py-24">

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
              The Cheon Way
            </p>

            <h2 className="mt-5 text-3xl font-light tracking-tight sm:text-4xl">
              Rooted in tradition.
              <br />
              <span className="font-medium">
                Made for today.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-7 text-neutral-600 sm:text-base">

              <p>
                Cheon was created from a simple idea — traditional fashion can
                feel modern, effortless, and relevant without losing the
                character that makes it special.
              </p>

              <p>
                Our collections explore this balance through contemporary
                silhouettes, carefully selected fabrics, elegant colours, and
                details inspired by the richness of Indian fashion.
              </p>

              <p>
                Every piece is designed with the modern woman in mind — someone
                who appreciates where fashion comes from while confidently
                creating her own style.
              </p>

            </div>

            <div className="mt-8">

              <a
                href="/shop"
                className="inline-flex items-center gap-2 border-b border-neutral-900 pb-1 text-sm font-medium transition hover:gap-3"
              >
                Explore the collection
                <FiArrowUpRight />
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          VALUES
      ===================================================== */}
      <section>

        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

          <div className="text-center">

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
              Why Cheon
            </p>

            <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl lg:text-5xl">
              Made with
              <span className="font-medium">
                {" "}purpose.
              </span>
            </h2>

          </div>


          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {/* Card */}
            <div className="border border-neutral-200 p-7 sm:p-9">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100">
                <FiShield />
              </div>

              <h3 className="mt-7 text-xl font-semibold">
                Quality First
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                We focus on materials, construction, finishing, and details
                that make every piece feel considered.
              </p>

            </div>


            {/* Card */}
            <div className="border border-neutral-200 p-7 sm:p-9">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100">
                <FiHeart />
              </div>

              <h3 className="mt-7 text-xl font-semibold">
                Designed for You
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                Our collections are designed around real moments — everyday
                dressing, celebrations, gatherings, and everything between.
              </p>

            </div>


            {/* Card */}
            <div className="border border-neutral-200 p-7 sm:p-9">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100">
                <FiRefreshCw />
              </div>

              <h3 className="mt-7 text-xl font-semibold">
                Evolving Tradition
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                We continuously reinterpret traditional influences to create
                something fresh, elegant, and distinctly contemporary.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          BRAND QUOTE
      ===================================================== */}
      <section className="border-y border-neutral-200 bg-neutral-900 text-white">

        <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 lg:py-28">

          <FiHeart className="mx-auto text-2xl text-white/60" />

          <blockquote className="mt-7 text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            “Tradition is not something we simply preserve.
            <br className="hidden sm:block" />
            It is something we continue to create.”
          </blockquote>

          <p className="mt-7 text-xs uppercase tracking-[0.25em] text-white/50">
            — Cheon
          </p>

        </div>

      </section>


      {/* =====================================================
          SHOP CTA
      ===================================================== */}
      <section>

        <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 lg:py-28">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
            Discover Cheon
          </p>

          <h2 className="mt-5 text-3xl font-light tracking-tight sm:text-4xl lg:text-5xl">
            Find something that
            <br />
            <span className="font-medium">
              feels like you.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-neutral-500 sm:text-base">
            Explore our latest collection and discover contemporary clothing
            inspired by the beauty of tradition.
          </p>

          <a
            href="/shop"
            className="mt-8 inline-flex items-center gap-3 bg-neutral-900 px-7 py-4 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            Shop the collection
            <FiArrowUpRight />
          </a>

        </div>

      </section>

    </main>
  );
};

export default AboutPage;

