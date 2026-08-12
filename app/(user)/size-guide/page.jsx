"use client";

import React from "react";
import {
  FiInfo,
  FiMaximize,
  FiUser,
  FiCheckCircle,
  FiHelpCircle,
  FiMail,
} from "react-icons/fi";

const womenSizes = [
  {
    size: "XS",
    bust: '32"',
    waist: '26"',
    hip: '34"',
    shoulder: '13.5"',
  },
  {
    size: "S",
    bust: '34"',
    waist: '28"',
    hip: '36"',
    shoulder: '14"',
  },
  {
    size: "M",
    bust: '36"',
    waist: '30"',
    hip: '38"',
    shoulder: '14.5"',
  },
  {
    size: "L",
    bust: '38"',
    waist: '32"',
    hip: '40"',
    shoulder: '15"',
  },
  {
    size: "XL",
    bust: '40"',
    waist: '34"',
    hip: '42"',
    shoulder: '15.5"',
  },
  {
    size: "XXL",
    bust: '42"',
    waist: '36"',
    hip: '44"',
    shoulder: '16"',
  },
];

const girlsSizes = [
  {
    size: "2-3Y",
    height: "92–98 cm",
    chest: "52–54 cm",
    waist: "50–52 cm",
    hip: "54–56 cm",
  },
  {
    size: "4-5Y",
    height: "104–110 cm",
    chest: "56–58 cm",
    waist: "52–54 cm",
    hip: "58–60 cm",
  },
  {
    size: "6-7Y",
    height: "116–122 cm",
    chest: "60–62 cm",
    waist: "54–56 cm",
    hip: "62–66 cm",
  },
  {
    size: "8-9Y",
    height: "128–134 cm",
    chest: "64–68 cm",
    waist: "56–58 cm",
    hip: "68–72 cm",
  },
  {
    size: "10-11Y",
    height: "140–146 cm",
    chest: "70–74 cm",
    waist: "58–62 cm",
    hip: "74–78 cm",
  },
  {
    size: "12-13Y",
    height: "152–158 cm",
    chest: "76–80 cm",
    waist: "62–66 cm",
    hip: "80–84 cm",
  },
];

const measurementSteps = [
  {
    number: "01",
    title: "Bust / Chest",
    description:
      "Measure around the fullest part of the bust or chest. Keep the measuring tape straight and comfortably snug.",
  },
  {
    number: "02",
    title: "Waist",
    description:
      "Measure around the narrowest part of your natural waist without pulling the tape too tightly.",
  },
  {
    number: "03",
    title: "Hip",
    description:
      "Measure around the fullest part of your hips while keeping the measuring tape level.",
  },
  {
    number: "04",
    title: "Shoulder",
    description:
      "Measure from one shoulder point to the other across the back, keeping the tape straight.",
  },
];

const SizeTable = ({ children, headers }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[650px] border-collapse text-left">
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50">
            {headers.map((header) => (
              <th
                key={header}
                className="whitespace-nowrap px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>{children}</tbody>
      </table>
    </div>
  );
};

const SizeGuidePage = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="border-b border-neutral-200">

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">

          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              <FiMaximize />
              Fit & Measurements
            </div>

            <h1 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
              Find Your
              <br />
              <span className="font-medium">
                Perfect Size
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
              Use our size guide to find the best fit for your Cheon pieces.
              For the most accurate result, take your measurements before
              choosing your size.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          QUICK TIP
      ===================================================== */}
      <section className="border-b border-neutral-200 bg-neutral-50">

        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10">

          <div className="flex items-start gap-4">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
              <FiInfo size={17} />
            </div>

            <div>

              <h2 className="text-sm font-semibold">
                Before you measure
              </h2>

              <p className="mt-1 text-sm leading-6 text-neutral-500">
                Use a soft measuring tape and wear lightweight clothing.
                Keep the tape comfortably snug without pulling it tightly.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          WOMEN'S SIZE GUIDE
      ===================================================== */}
      <section>

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">

          <div className="mb-10">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100">
                <FiUser />
              </div>

              <div>

                <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                  Clothing
                </p>

                <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Women&apos;s Size Guide
                </h2>

              </div>

            </div>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-500">
              These measurements are intended as a general guide. Please also
              check the individual product page for product-specific sizing
              information.
            </p>

          </div>


          <div className="overflow-hidden border border-neutral-200">

            <SizeTable
              headers={[
                "Size",
                "Bust",
                "Waist",
                "Hip",
                "Shoulder",
              ]}
            >

              {womenSizes.map((item) => (
                <tr
                  key={item.size}
                  className="border-b border-neutral-200 last:border-b-0"
                >

                  <td className="px-5 py-5 text-sm font-semibold text-neutral-900">
                    {item.size}
                  </td>

                  <td className="px-5 py-5 text-sm text-neutral-600">
                    {item.bust}
                  </td>

                  <td className="px-5 py-5 text-sm text-neutral-600">
                    {item.waist}
                  </td>

                  <td className="px-5 py-5 text-sm text-neutral-600">
                    {item.hip}
                  </td>

                  <td className="px-5 py-5 text-sm text-neutral-600">
                    {item.shoulder}
                  </td>

                </tr>
              ))}

            </SizeTable>

          </div>

          <p className="mt-4 text-xs leading-6 text-neutral-400">
            Measurements shown above are body measurements and may vary
            slightly depending on the garment style and fit.
          </p>

        </div>

      </section>


      {/* =====================================================
          GIRLS SIZE GUIDE
      ===================================================== */}
      <section className="border-y border-neutral-200 bg-neutral-50">

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">

          <div className="mb-10">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
                <FiUser />
              </div>

              <div>

                <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                  Kids
                </p>

                <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Girls&apos; Size Guide
                </h2>

              </div>

            </div>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-500">
              For children, height and chest measurements are often the best
              starting point when choosing a size.
            </p>

          </div>


          <div className="overflow-hidden border border-neutral-200 bg-white">

            <SizeTable
              headers={[
                "Age",
                "Height",
                "Chest",
                "Waist",
                "Hip",
              ]}
            >

              {girlsSizes.map((item) => (
                <tr
                  key={item.size}
                  className="border-b border-neutral-200 last:border-b-0"
                >

                  <td className="px-5 py-5 text-sm font-semibold text-neutral-900">
                    {item.size}
                  </td>

                  <td className="px-5 py-5 text-sm text-neutral-600">
                    {item.height}
                  </td>

                  <td className="px-5 py-5 text-sm text-neutral-600">
                    {item.chest}
                  </td>

                  <td className="px-5 py-5 text-sm text-neutral-600">
                    {item.waist}
                  </td>

                  <td className="px-5 py-5 text-sm text-neutral-600">
                    {item.hip}
                  </td>

                </tr>
              ))}

            </SizeTable>

          </div>

          <p className="mt-4 text-xs leading-6 text-neutral-400">
            Age ranges are approximate. Children of the same age can have
            different body proportions, so we recommend checking measurements
            whenever possible.
          </p>

        </div>

      </section>


      {/* =====================================================
          HOW TO MEASURE
      ===================================================== */}
      <section>

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">

          <div className="max-w-2xl">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Step by Step
            </p>

            <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
              How to
              <span className="font-medium">
                {" "}measure
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-neutral-500 sm:text-base">
              Follow these simple steps to get measurements that will help you
              choose your Cheon size with confidence.
            </p>

          </div>


          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">

            {measurementSteps.map((step) => (
              <div
                key={step.number}
                className="border border-neutral-200 p-7 sm:p-8"
              >

                <div className="flex items-center justify-between">

                  <span className="text-xs font-semibold tracking-[0.2em] text-neutral-400">
                    {step.number}
                  </span>

                  <FiMaximize className="text-neutral-400" />

                </div>

                <h3 className="mt-8 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-neutral-500">
                  {step.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          FIT GUIDE
      ===================================================== */}
      <section className="border-y border-neutral-200 bg-neutral-50">

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                Choosing Your Fit
              </p>

              <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
                Between two
                <br />
                <span className="font-medium">
                  sizes?
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-500 sm:text-base">
                If your measurements fall between two sizes, consider the
                intended fit of the garment. For a relaxed silhouette, you may
                prefer the larger size. For a closer fit, the smaller size may
                be more suitable.
              </p>

            </div>


            <div className="space-y-3">

              <div className="flex gap-4 border border-neutral-200 bg-white p-5">

                <FiCheckCircle className="mt-1 shrink-0 text-lg" />

                <div>
                  <p className="text-sm font-semibold">
                    For a relaxed fit
                  </p>

                  <p className="mt-1 text-sm leading-6 text-neutral-500">
                    Consider choosing the larger size.
                  </p>
                </div>

              </div>


              <div className="flex gap-4 border border-neutral-200 bg-white p-5">

                <FiCheckCircle className="mt-1 shrink-0 text-lg" />

                <div>
                  <p className="text-sm font-semibold">
                    For a closer fit
                  </p>

                  <p className="mt-1 text-sm leading-6 text-neutral-500">
                    Consider choosing the smaller size.
                  </p>
                </div>

              </div>


              <div className="flex gap-4 border border-neutral-200 bg-white p-5">

                <FiCheckCircle className="mt-1 shrink-0 text-lg" />

                <div>
                  <p className="text-sm font-semibold">
                    Always check the product page
                  </p>

                  <p className="mt-1 text-sm leading-6 text-neutral-500">
                    Some designs may have their own fit or measurement guide.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          DISCLAIMER
      ===================================================== */}
      <section>

        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 lg:py-20">

          <FiInfo className="mx-auto text-xl text-neutral-400" />

          <h2 className="mt-5 text-lg font-semibold">
            A note about sizing
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-neutral-500">
            Our size guide is intended to help you make an informed choice.
            Measurements can vary slightly between garments due to fabric,
            construction, design, and intended fit. When available, always
            refer to the size information provided on the individual product
            page.
          </p>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ===================================================== */}
      <section className="bg-neutral-900 text-white">

        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8 lg:py-20">

          <FiHelpCircle className="mx-auto text-2xl text-white/60" />

          <h2 className="mt-5 text-2xl font-light sm:text-3xl">
            Still unsure about your size?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Our team can help you choose the right size. Send us your
            measurements and the product you are interested in.
          </p>

          <a
            href="mailto:support@yourdomain.com"
            className="mt-7 inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-sm font-medium transition hover:bg-white hover:text-neutral-900"
          >
            Ask Cheon
            <FiMail />
          </a>

        </div>

      </section>

    </main>
  );
};

export default SizeGuidePage;

