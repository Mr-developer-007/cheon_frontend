"use client";

import React, { useState } from "react";
import {
  FiChevronDown,
  FiHelpCircle,
  FiShoppingBag,
  FiTruck,
  FiRefreshCw,
  FiCreditCard,
  FiPackage,
  FiUser,
  FiMail,
} from "react-icons/fi";

const faqCategories = [
  {
    title: "Orders & Shopping",
    icon: FiShoppingBag,
    questions: [
      {
        question: "How do I place an order?",
        answer:
          "Browse our collection, select the product you love, choose the required size or variant, and add it to your cart. Once you are ready, proceed to checkout, enter your delivery details, select your preferred payment method, and place your order.",
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "If you need to change or cancel an order, please contact our support team as soon as possible. Once an order has been processed or dispatched, changes or cancellation may no longer be possible.",
      },
      {
        question: "How can I check my order status?",
        answer:
          "Once your order has been shipped, you will receive the relevant shipping or tracking information. You can also contact our support team with your order details for assistance.",
      },
      {
        question: "Can I order multiple products together?",
        answer:
          "Yes. You can add multiple products to your shopping cart and complete them as a single order, subject to product availability.",
      },
    ],
  },

  {
    title: "Shipping & Delivery",
    icon: FiTruck,
    questions: [
      {
        question: "Where does Cheon deliver?",
        answer:
          "Cheon currently delivers to locations supported by our delivery partners. Delivery availability and charges may vary depending on your location.",
      },
      {
        question: "How long will my order take to arrive?",
        answer:
          "Delivery time depends on your location, product availability, order processing time, and courier service. The estimated delivery timeline will be shown during the ordering process whenever available.",
      },
      {
        question: "How can I track my order?",
        answer:
          "Once your order has been dispatched, tracking information may be shared with you through the contact details provided during checkout. You can use the tracking information to follow your shipment.",
      },
      {
        question: "What if my package is delayed?",
        answer:
          "Occasionally, deliveries may be delayed due to weather, holidays, courier issues, high order volumes, or circumstances outside our control. If your order is significantly delayed, please contact our support team.",
      },
      {
        question: "What if I entered the wrong delivery address?",
        answer:
          "Please contact us immediately if you notice an incorrect address. If the order has not yet been dispatched, we may be able to update it. Once dispatched, changes may not be possible.",
      },
    ],
  },

  {
    title: "Returns & Exchanges",
    icon: FiRefreshCw,
    questions: [
      {
        question: "Can I return a product?",
        answer:
          "Eligible products may be returned according to our Return & Exchange Policy. Products generally need to be unused, unworn, and returned with their original tags and packaging.",
      },
      {
        question: "Can I exchange my product for another size?",
        answer:
          "Size exchanges may be available for eligible products, subject to stock availability and the conditions specified in our Return & Exchange Policy.",
      },
      {
        question: "How do I request a return or exchange?",
        answer:
          "Contact our support team with your order number and the reason for the return or exchange. Our team will guide you through the applicable process.",
      },
      {
        question: "How long do refunds take?",
        answer:
          "Once an approved return has been received and inspected, eligible refunds are processed through the applicable payment method. The time taken for the amount to appear in your account may depend on your bank or payment provider.",
      },
      {
        question: "Are all products eligible for return?",
        answer:
          "Not necessarily. Certain products, sale items, customised products, or other specified items may have different return or exchange conditions. Please check our Return & Exchange Policy before purchasing.",
      },
    ],
  },

  {
    title: "Payments",
    icon: FiCreditCard,
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "Available payment methods are displayed during checkout. Depending on your location and our payment partners, these may include cards, UPI, net banking, wallets, or other supported methods.",
      },
      {
        question: "Is online payment secure?",
        answer:
          "Payments are processed using third-party payment service providers that use security measures designed to protect payment transactions. Cheon does not intentionally store your complete card credentials.",
      },
      {
        question: "What happens if my payment fails?",
        answer:
          "If a payment fails, please check your payment details and try again. If money has been deducted but your order was not confirmed, please contact our support team with the transaction details.",
      },
      {
        question: "Will I receive an order confirmation?",
        answer:
          "Yes. After a successful order, confirmation details are generally sent using the contact information provided during checkout.",
      },
    ],
  },

  {
    title: "Products & Sizes",
    icon: FiPackage,
    questions: [
      {
        question: "How do I choose the right size?",
        answer:
          "Please refer to the size guide provided on the relevant product page. We recommend checking your measurements and comparing them with our size information before placing an order.",
      },
      {
        question: "Are product colors exactly as shown?",
        answer:
          "We make every effort to display product colors accurately. However, colors may appear slightly different depending on your screen, device settings, lighting, and photography conditions.",
      },
      {
        question: "Will the product look exactly like the pictures?",
        answer:
          "Our product photographs represent the actual products as accurately as possible. Minor variations in color, texture, fabric, embroidery, or finishing may occur due to manufacturing and the nature of the materials.",
      },
      {
        question: "What if the product I want is out of stock?",
        answer:
          "If a product is unavailable, you may check back later for restocking. You can also contact our support team to ask about expected availability.",
      },
    ],
  },

  {
    title: "Account & Support",
    icon: FiUser,
    questions: [
      {
        question: "Do I need an account to place an order?",
        answer:
          "Account requirements may vary depending on the checkout experience available on our website. Creating an account can make it easier to manage orders, addresses, and future purchases.",
      },
      {
        question: "I forgot my password. What should I do?",
        answer:
          "Use the password recovery option available on the login page. If you continue to experience problems, contact our support team.",
      },
      {
        question: "How can I contact Cheon?",
        answer:
          "You can contact our support team using the email address provided on our website. Please include your order number when contacting us about an existing order.",
      },
    ],
  },
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-neutral-200 last:border-b-0">
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-sm font-medium leading-6 text-neutral-900 sm:text-base">
          {question}
        </span>

        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <FiChevronDown size={17} />
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-neutral-500 sm:text-base">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

const FAQPage = () => {
  const [openItem, setOpenItem] = useState("0-0");

  const handleToggle = (categoryIndex, questionIndex) => {
    const id = `${categoryIndex}-${questionIndex}`;

    setOpenItem((current) => (current === id ? null : id));
  };

  return (
    <main className="min-h-screen bg-white text-neutral-900">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">

          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              <FiHelpCircle />
              Help Center
            </div>

            <h1 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
              Frequently
              <br />
              <span className="font-medium">
                Asked Questions
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
              Find answers to common questions about shopping, orders,
              delivery, returns, payments, and your Cheon experience.
            </p>

          </div>

        </div>
      </section>


      {/* =====================================================
          QUICK INFO
      ===================================================== */}
      <section className="border-b border-neutral-200 bg-neutral-50">

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px bg-neutral-200 sm:grid-cols-3">

          <div className="bg-neutral-50 px-6 py-7 sm:px-8">

            <FiShoppingBag className="text-xl" />

            <p className="mt-4 text-sm font-semibold">
              Orders
            </p>

            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Questions about placing and managing your order.
            </p>

          </div>

          <div className="bg-neutral-50 px-6 py-7 sm:px-8">

            <FiTruck className="text-xl" />

            <p className="mt-4 text-sm font-semibold">
              Delivery
            </p>

            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Information about shipping and tracking.
            </p>

          </div>

          <div className="bg-neutral-50 px-6 py-7 sm:px-8">

            <FiRefreshCw className="text-xl" />

            <p className="mt-4 text-sm font-semibold">
              Returns
            </p>

            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Learn about returns, exchanges, and refunds.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          FAQ CONTENT
      ===================================================== */}
      <section>

        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-24">

          <div className="space-y-16">

            {faqCategories.map((category, categoryIndex) => {
              const Icon = category.icon;

              return (
                <section key={category.title}>

                  {/* Category Header */}
                  <div className="mb-6 flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-100">
                      <Icon size={19} />
                    </div>

                    <div>

                      <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                        Category
                      </p>

                      <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                        {category.title}
                      </h2>

                    </div>

                  </div>


                  {/* Questions */}
                  <div className="border-y border-neutral-200">

                    {category.questions.map((item, questionIndex) => {
                      const id = `${categoryIndex}-${questionIndex}`;

                      return (
                        <FAQItem
                          key={item.question}
                          question={item.question}
                          answer={item.answer}
                          isOpen={openItem === id}
                          onClick={() =>
                            handleToggle(categoryIndex, questionIndex)
                          }
                        />
                      );
                    })}

                  </div>

                </section>
              );
            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT CTA
      ===================================================== */}
      <section className="border-t border-neutral-200 bg-neutral-900 text-white">

        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8 lg:py-20">

          <FiMail className="mx-auto text-2xl text-white/60" />

          <h2 className="mt-5 text-2xl font-light sm:text-3xl">
            Still have a question?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Our support team is happy to help. Send us your question and we
            will get back to you as soon as possible.
          </p>

          <a
            href="mailto:support@yourdomain.com"
            className="mt-7 inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-sm font-medium transition hover:bg-white hover:text-neutral-900"
          >
            Contact Cheon
            <FiMail />
          </a>

        </div>

      </section>

    </main>
  );
};

export default FAQPage;

