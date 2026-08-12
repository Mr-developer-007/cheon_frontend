"use client";

import React, { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiArrowUpRight,
  FiHelpCircle,
  FiShoppingBag,
} from "react-icons/fi";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderNumber: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect this form to your API/email service
    console.log("Contact Form:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      orderNumber: "",
      subject: "",
      message: "",
    });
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
              <FiMail />
              Get in Touch
            </div>

            <h1 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
              We&apos;d love to
              <br />
              <span className="font-medium">
                hear from you.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
              Have a question about an order, product, size, return, or
              anything else? Our team is here to help.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT INFO
      ===================================================== */}
      <section className="border-b border-neutral-200 bg-neutral-50">

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">

          {/* Email */}
          <div className="bg-neutral-50 px-6 py-8 sm:px-8">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <FiMail />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
              Email
            </p>

            <a
              href="mailto:support@yourdomain.com"
              className="mt-2 block text-sm font-medium text-neutral-900 hover:underline"
            >
              support@yourdomain.com
            </a>

          </div>


          {/* Phone */}
          <div className="bg-neutral-50 px-6 py-8 sm:px-8">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <FiPhone />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
              Phone
            </p>

            <a
              href="tel:+919999999999"
              className="mt-2 block text-sm font-medium text-neutral-900 hover:underline"
            >
              +91 99999 99999
            </a>

          </div>


          {/* Hours */}
          <div className="bg-neutral-50 px-6 py-8 sm:px-8">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <FiClock />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
              Support Hours
            </p>

            <p className="mt-2 text-sm font-medium">
              Mon – Sat
            </p>

            <p className="mt-1 text-sm text-neutral-500">
              10:00 AM – 6:00 PM
            </p>

          </div>


          {/* Location */}
          <div className="bg-neutral-50 px-6 py-8 sm:px-8">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <FiMapPin />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
              Location
            </p>

            <p className="mt-2 text-sm font-medium">
              India
            </p>

            <p className="mt-1 text-sm text-neutral-500">
              Online Store
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT FORM
      ===================================================== */}
      <section>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-24">

          {/* Left Content */}
          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Customer Support
            </p>

            <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
              How can we
              <br />
              <span className="font-medium">
                help?
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-neutral-500 sm:text-base">
              Send us a message and our team will get back to you as soon as
              possible. For order-related questions, including your order
              number helps us assist you faster.
            </p>


            {/* Quick Links */}
            <div className="mt-10 space-y-3">

              <a
                href="/faq"
                className="flex items-center justify-between border border-neutral-200 p-5 transition hover:border-neutral-900"
              >

                <div className="flex items-center gap-4">

                  <FiHelpCircle />

                  <div>

                    <p className="text-sm font-semibold">
                      Frequently Asked Questions
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                      Find quick answers to common questions.
                    </p>

                  </div>

                </div>

                <FiArrowUpRight />

              </a>


              <a
                href="/return-policy"
                className="flex items-center justify-between border border-neutral-200 p-5 transition hover:border-neutral-900"
              >

                <div className="flex items-center gap-4">

                  <FiShoppingBag />

                  <div>

                    <p className="text-sm font-semibold">
                      Returns & Exchanges
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                      Learn about our return process.
                    </p>

                  </div>

                </div>

                <FiArrowUpRight />

              </a>

            </div>

          </div>


          {/* Form */}
          <div className="border border-neutral-200 p-6 sm:p-8 lg:p-10">

            {submitted ? (

              <div className="flex min-h-[450px] flex-col items-center justify-center text-center">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-900 text-white">
                  <FiSend />
                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  Message sent
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-neutral-500">
                  Thank you for reaching out to Cheon. Our team will review
                  your message and get back to you as soon as possible.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 border border-neutral-900 px-6 py-3 text-sm font-medium transition hover:bg-neutral-900 hover:text-white"
                >
                  Send another message
                </button>

              </div>

            ) : (

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                <div>

                  <h3 className="text-xl font-semibold">
                    Send us a message
                  </h3>

                  <p className="mt-2 text-sm text-neutral-500">
                    Fill in the details below and we&apos;ll be in touch.
                  </p>

                </div>


                {/* Name + Email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>

                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-900"
                    />

                  </div>


                  <div>

                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-900"
                    />

                  </div>

                </div>


                {/* Order Number */}
                <div>

                  <label
                    htmlFor="orderNumber"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500"
                  >
                    Order Number
                    <span className="ml-1 font-normal normal-case tracking-normal text-neutral-400">
                      (optional)
                    </span>
                  </label>

                  <input
                    id="orderNumber"
                    name="orderNumber"
                    type="text"
                    value={formData.orderNumber}
                    onChange={handleChange}
                    placeholder="e.g. CHN-12345"
                    className="w-full border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-900"
                  />

                </div>


                {/* Subject */}
                <div>

                  <label
                    htmlFor="subject"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500"
                  >
                    Subject
                  </label>

                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-neutral-900"
                  >

                    <option value="">
                      Select a subject
                    </option>

                    <option value="order">
                      Order enquiry
                    </option>

                    <option value="shipping">
                      Shipping & delivery
                    </option>

                    <option value="return">
                      Return or exchange
                    </option>

                    <option value="product">
                      Product enquiry
                    </option>

                    <option value="size">
                      Size assistance
                    </option>

                    <option value="payment">
                      Payment issue
                    </option>

                    <option value="other">
                      Other
                    </option>

                  </select>

                </div>


                {/* Message */}
                <div>

                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className="w-full resize-none border border-neutral-200 bg-white px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900"
                  />

                </div>


                {/* Submit */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 bg-neutral-900 px-6 py-4 text-sm font-medium text-white transition hover:bg-neutral-800"
                >
                  Send Message
                  <FiSend />
                </button>


                <p className="text-center text-xs leading-5 text-neutral-400">
                  By submitting this form, you agree that Cheon may use your
                  information to respond to your enquiry.
                </p>

              </form>

            )}

          </div>

        </div>

      </section>


      {/* =====================================================
          BRAND CTA
      ===================================================== */}
      <section className="border-t border-neutral-200 bg-neutral-50">

        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 lg:py-20">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Cheon
          </p>

          <h2 className="mt-5 text-3xl font-light tracking-tight sm:text-4xl">
            Tradition,
            <span className="font-medium">
              {" "}reimagined.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-500 sm:text-base">
            Have a question or simply want to know more about Cheon? We&apos;re
            always happy to hear from you.
          </p>

        </div>

      </section>

    </main>
  );
};

export default ContactPage;

