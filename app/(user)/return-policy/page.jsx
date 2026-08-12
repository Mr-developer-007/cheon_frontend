"use client";

import React from "react";
import {
  FiRefreshCw,
  FiPackage,
  FiCheckCircle,
  FiXCircle,
  FiTruck,
  FiCreditCard,
  FiCamera,
  FiMail,
  FiAlertCircle,
  FiClock,
} from "react-icons/fi";

const sections = [
  {
    icon: FiCheckCircle,
    title: "1. Return Eligibility",
    content: (
      <>
        <p>
          At Cheon, we want you to feel confident about every purchase.
          Eligible products may be returned if they meet the conditions
          mentioned below.
        </p>

        <ul>
          <li>
            The return request must be submitted within the applicable return
            period.
          </li>
          <li>
            The product must be unused, unworn, unwashed, and free from any
            damage or alteration.
          </li>
          <li>
            Original product tags and labels must remain attached.
          </li>
          <li>
            The product should be returned in its original packaging wherever
            possible.
          </li>
          <li>
            The product should not have any makeup, perfume, stains, marks, or
            other signs of use.
          </li>
        </ul>

        <p>
          Products that do not meet these conditions may be rejected after
          inspection.
        </p>
      </>
    ),
  },

  {
    icon: FiClock,
    title: "2. Return Window",
    content: (
      <>
        <p>
          Return requests must be submitted within{" "}
          <strong>7 days of delivery</strong>, unless a different return period
          is specifically mentioned on the product page.
        </p>

        <p>
          The return period begins from the date the order is marked as
          delivered.
        </p>

        <div className="rounded-2xl bg-neutral-50 p-5">
          <p className="text-sm font-semibold text-neutral-900">
            Important
          </p>

          <p className="mt-2 text-sm leading-6 text-neutral-600">
            Return requests submitted after the applicable return window may
            not be accepted.
          </p>
        </div>
      </>
    ),
  },

  {
    icon: FiXCircle,
    title: "3. Non-Returnable Products",
    content: (
      <>
        <p>
          Certain products may not be eligible for return or exchange for
          hygiene, safety, customization, or other reasons.
        </p>

        <ul>
          <li>Products marked as non-returnable.</li>
          <li>Customized or personalized products.</li>
          <li>Products that have been worn, washed, or altered.</li>
          <li>Products without their original tags.</li>
          <li>Products damaged after delivery due to customer handling.</li>
          <li>Products returned with stains, odors, or visible signs of use.</li>
        </ul>

        <p>
          Please check the individual product page for any product-specific
          return restrictions before placing your order.
        </p>
      </>
    ),
  },

  {
    icon: FiPackage,
    title: "4. How to Request a Return",
    content: (
      <>
        <p>
          To request a return, contact our support team using the email
          provided on our website.
        </p>

        <p>Please include the following information:</p>

        <ul>
          <li>Your order number.</li>
          <li>The product you want to return.</li>
          <li>The reason for the return.</li>
          <li>Relevant photographs, if requested.</li>
        </ul>

        <p>
          Our team will review the request and provide the next steps if the
          product is eligible for return.
        </p>
      </>
    ),
  },

  {
    icon: FiCamera,
    title: "5. Damaged, Defective or Incorrect Product",
    content: (
      <>
        <p>
          If you receive a damaged, defective, or incorrect product, please
          contact us as soon as possible after delivery.
        </p>

        <p>
          We may request clear photographs or videos showing the product,
          packaging, shipping label, and the issue you received.
        </p>

        <p>
          After reviewing the issue, we may offer an appropriate resolution,
          which can include a replacement, exchange, or refund depending on the
          circumstances and product availability.
        </p>
      </>
    ),
  },

  {
    icon: FiTruck,
    title: "6. Return Shipping",
    content: (
      <>
        <p>
          Return shipping arrangements may vary depending on the reason for
          the return.
        </p>

        <ul>
          <li>
            For eligible returns due to a Cheon error, damaged product, or
            incorrect product, return shipping may be arranged or reimbursed
            according to our assessment.
          </li>
          <li>
            For customer-requested returns, applicable shipping or handling
            charges may be deducted from the refund where permitted.
          </li>
          <li>
            Customers should not send products to an address without receiving
            return instructions from Cheon.
          </li>
        </ul>
      </>
    ),
  },

  {
    icon: FiRefreshCw,
    title: "7. Exchanges",
    content: (
      <>
        <p>
          Exchanges may be available for eligible products, subject to
          availability.
        </p>

        <ul>
          <li>The product must satisfy the return eligibility conditions.</li>
          <li>The requested size or variant must be in stock.</li>
          <li>
            Some products may be eligible for return but not direct exchange.
          </li>
        </ul>

        <p>
          If the requested replacement is unavailable, we may offer another
          applicable resolution according to our policy.
        </p>
      </>
    ),
  },

  {
    icon: FiCreditCard,
    title: "8. Refunds",
    content: (
      <>
        <p>
          Once an approved return is received and inspected, we will process
          the eligible refund.
        </p>

        <ul>
          <li>
            Refunds are generally issued through the original payment method
            where possible.
          </li>
          <li>
            The time required for the refund to appear in your account depends
            on your bank or payment provider.
          </li>
          <li>
            Applicable shipping or other charges may be deducted where
            permitted under the return terms.
          </li>
        </ul>

        <p>
          A refund will only be initiated after the returned product has been
          received and successfully inspected.
        </p>
      </>
    ),
  },

  {
    icon: FiAlertCircle,
    title: "9. Return Inspection",
    content: (
      <>
        <p>
          All returned products are subject to inspection before a return,
          exchange, or refund is approved.
        </p>

        <p>
          If the returned product does not meet the eligibility requirements,
          Cheon may reject the return.
        </p>

        <p>
          In such cases, the product may be returned to the customer, and
          additional delivery charges may apply where applicable.
        </p>
      </>
    ),
  },

  {
    icon: FiPackage,
    title: "10. Return Packaging",
    content: (
      <>
        <p>
          Please pack the product securely to prevent damage during return
          transportation.
        </p>

        <p>
          We recommend keeping the original packaging until you are certain
          that you will keep the product.
        </p>
      </>
    ),
  },

  {
    icon: FiAlertCircle,
    title: "11. Important Conditions",
    content: (
      <>
        <ul>
          <li>
            Do not remove product tags if you are unsure about keeping the
            product.
          </li>
          <li>
            Do not wash, iron, alter, or otherwise modify a product before
            requesting a return.
          </li>
          <li>
            Do not send a return without receiving instructions from our
            support team.
          </li>
          <li>
            Return approval does not guarantee an automatic refund until the
            product passes inspection.
          </li>
        </ul>
      </>
    ),
  },

  {
    icon: FiMail,
    title: "12. Contact Us",
    content: (
      <>
        <p>
          If you have questions about a return, exchange, replacement, or
          refund, please contact our customer support team.
        </p>

        <div className="mt-6 rounded-2xl bg-neutral-50 p-5">
          <p className="font-semibold text-neutral-900">
            Cheon Customer Support
          </p>

          <p className="mt-2 text-sm text-neutral-600">
            Email: support@yourdomain.com
          </p>

          <p className="mt-1 text-sm text-neutral-600">
            Website: yourdomain.com
          </p>
        </div>
      </>
    ),
  },
];

const ReturnPolicyPage = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="border-b border-neutral-200">

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">

          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              <FiRefreshCw />
              Returns & Exchanges
            </div>

            <h1 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
              Return
              <br />
              <span className="font-medium">
                Policy
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
              We want you to feel confident when shopping with Cheon. Learn
              about our return, exchange, replacement, and refund process.
            </p>

            <p className="mt-5 text-xs uppercase tracking-[0.15em] text-neutral-400">
              Last updated: August 2026
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          QUICK RETURN INFO
      ===================================================== */}
      <section className="border-b border-neutral-200 bg-neutral-50">

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px bg-neutral-200 sm:grid-cols-3">

          <div className="bg-neutral-50 px-6 py-7 sm:px-8">

            <FiClock className="text-xl" />

            <p className="mt-4 text-sm font-semibold">
              7-Day Return Window
            </p>

            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Eligible return requests should generally be submitted within
              7 days of delivery.
            </p>

          </div>


          <div className="bg-neutral-50 px-6 py-7 sm:px-8">

            <FiPackage className="text-xl" />

            <p className="mt-4 text-sm font-semibold">
              Original Condition
            </p>

            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Products should be unused, unworn, unwashed, and have their
              original tags attached.
            </p>

          </div>


          <div className="bg-neutral-50 px-6 py-7 sm:px-8">

            <FiCreditCard className="text-xl" />

            <p className="mt-4 text-sm font-semibold">
              Refund After Inspection
            </p>

            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Eligible refunds are processed after the returned product is
              received and inspected.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          RETURN PROCESS
      ===================================================== */}
      <section>

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">

          <div className="max-w-2xl">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Simple Process
            </p>

            <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
              How to make a
              <span className="font-medium">
                {" "}return
              </span>
            </h2>

          </div>


          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-neutral-200 bg-neutral-200 md:grid-cols-4">

            <div className="bg-white p-7">

              <span className="text-xs font-semibold tracking-[0.2em] text-neutral-400">
                01
              </span>

              <h3 className="mt-7 text-lg font-semibold">
                Contact Us
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                Contact our support team with your order details and return
                reason.
              </p>

            </div>


            <div className="bg-white p-7">

              <span className="text-xs font-semibold tracking-[0.2em] text-neutral-400">
                02
              </span>

              <h3 className="mt-7 text-lg font-semibold">
                Get Approval
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                Our team reviews your request and confirms whether the product
                is eligible.
              </p>

            </div>


            <div className="bg-white p-7">

              <span className="text-xs font-semibold tracking-[0.2em] text-neutral-400">
                03
              </span>

              <h3 className="mt-7 text-lg font-semibold">
                Send Product
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                Pack the product securely and follow the return instructions
                provided by our team.
              </p>

            </div>


            <div className="bg-white p-7">

              <span className="text-xs font-semibold tracking-[0.2em] text-neutral-400">
                04
              </span>

              <h3 className="mt-7 text-lg font-semibold">
                Inspection & Refund
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                After inspection, the eligible refund or replacement will be
                processed.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          POLICY CONTENT
      ===================================================== */}
      <section className="border-t border-neutral-200">

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[240px_1fr]">

            {/* Sidebar */}
            <aside className="hidden lg:block">

              <div className="sticky top-28">

                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                  Return Policy
                </p>

                <nav className="space-y-2">

                  {sections.map((section, index) => (
                    <a
                      key={section.title}
                      href={`#return-section-${index + 1}`}
                      className="block border-l border-neutral-200 py-1 pl-4 text-sm text-neutral-500 transition hover:border-neutral-900 hover:text-neutral-900"
                    >
                      {section.title.replace(/^\d+\.\s/, "")}
                    </a>
                  ))}

                </nav>

              </div>

            </aside>


            {/* Main Content */}
            <div className="max-w-3xl">

              <div className="space-y-12">

                {sections.map((section, index) => {
                  const Icon = section.icon;

                  return (
                    <article
                      key={section.title}
                      id={`return-section-${index + 1}`}
                      className="scroll-mt-28 border-b border-neutral-200 pb-12 last:border-b-0"
                    >

                      <div className="flex items-start gap-4">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-800">
                          <Icon size={18} />
                        </div>

                        <div className="min-w-0 flex-1">

                          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                            {section.title}
                          </h2>

                          <div className="mt-5 space-y-4 text-sm leading-7 text-neutral-600 sm:text-base">

                            {section.content}

                          </div>

                        </div>

                      </div>

                    </article>
                  );
                })}

              </div>


              {/* Final Contact */}
              <div className="mt-4 rounded-3xl bg-neutral-900 p-7 text-white sm:p-9">

                <div className="flex items-start gap-4">

                  <FiMail className="mt-1 shrink-0 text-xl" />

                  <div>

                    <h3 className="text-lg font-semibold">
                      Need help with a return?
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-white/60">
                      Contact our support team with your order number and
                      we&apos;ll guide you through the return process.
                    </p>

                    <a
                      href="mailto:support@yourdomain.com"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
                    >
                      Contact Cheon
                      <FiMail />
                    </a>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          BOTTOM NOTE
      ===================================================== */}
      <section className="border-t border-neutral-200 bg-neutral-50">

        <div className="mx-auto max-w-4xl px-5 py-14 text-center sm:px-8">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Please Note
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-neutral-500">
            This Return Policy should be read together with Cheon&apos;s Terms
            & Conditions, Privacy Policy, Shipping Policy, and any
            product-specific conditions displayed on the website.
          </p>

        </div>

      </section>

    </main>
  );
};

export default ReturnPolicyPage;

