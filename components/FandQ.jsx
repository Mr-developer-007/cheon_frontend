"use client";

import React, { useState } from "react";
import {
  FaChevronDown,
  FaQuestion,
} from "react-icons/fa6";

const faqData = [
  {
    question: "How do I choose the correct size?",
    answer:
      "Use the size guide available on each product page. We recommend comparing the measurements with a garment that already fits you comfortably.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Orders are usually dispatched within 1–2 business days. Delivery generally takes 3–7 business days, depending on your location.",
  },
  {
    question: "Do you offer Cash on Delivery?",
    answer:
      "Yes, Cash on Delivery is available for selected locations. Available payment methods will be displayed during checkout.",
  },
  {
    question: "Can I return or exchange my order?",
    answer:
      "Eligible products can be returned or exchanged within 7 days of delivery. The item must be unused, unwashed, and have its original tags and packaging.",
  },
  {
    question: "How can I track my order?",
    answer:
      "After your order is dispatched, you will receive a tracking link through email or SMS. You can also track it from the My Orders section.",
  },
  {
    question: "How should I care for Cheon garments?",
    answer:
      "Follow the wash-care instructions mentioned on the product label. Dry cleaning is recommended for embroidered and delicate garments.",
  },
  {
    question: "Are the product colours exactly as shown?",
    answer:
      "We make every effort to display accurate colours. However, the actual shade may vary slightly due to lighting, photography, and screen settings.",
  },
];

const FandQ = () => {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const toggleFaq = (index) => {
    setActiveIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <section className="bg-[#f8f4ed] px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Left Content */}
          <div className="h-fit lg:sticky lg:top-28">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-black text-[#d6b36a]">
              <FaQuestion size={18} />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">
              Need Assistance?
            </p>

            <h2 className="mt-4 max-w-md font-serif text-4xl leading-tight text-neutral-950 sm:text-5xl lg:text-6xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-neutral-600">
              Find answers about sizing,
              delivery, returns, payments and
              garment care before placing your
              Cheon order.
            </p>

            <div className="mt-8 border-l-2 border-[#b99145] pl-5">
              <p className="text-sm text-neutral-500">
                Still have questions?
              </p>

              <a
                href="/contact"
                className="mt-1 inline-block text-sm font-semibold uppercase tracking-[0.18em] text-neutral-950 transition-colors hover:text-[#9a752e]"
              >
                Contact our support team
              </a>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="overflow-hidden border border-black/10 bg-white">
            {faqData.map((faq, index) => {
              const isActive =
                activeIndex === index;

              return (
                <div
                  key={faq.question}
                  className="border-b border-black/10 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() =>
                      toggleFaq(index)
                    }
                    aria-expanded={isActive}
                    className="flex w-full items-center justify-between gap-5 px-5 py-6 text-left sm:px-8 sm:py-7"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-1 font-serif text-sm text-[#a17c35]">
                        {String(
                          index + 1
                        ).padStart(2, "0")}
                      </span>

                      <h3 className="text-base font-semibold leading-6 text-neutral-950 sm:text-lg">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "rotate-180 border-black bg-black text-white"
                          : "border-black/20 bg-transparent text-black"
                      }`}
                    >
                      <FaChevronDown
                        size={15}
                      />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-7 pl-[53px] pr-6 text-sm leading-7 text-neutral-600 sm:pb-8 sm:pl-[76px] sm:pr-16 sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FandQ;