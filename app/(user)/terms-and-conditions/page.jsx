"use client";

import React from "react";
import {
  FiFileText,
  FiShoppingBag,
  FiCreditCard,
  FiTruck,
  FiRefreshCw,
  FiPackage,
  FiAlertCircle,
  FiShield,
  FiGlobe,
  FiMail,
  FiCheckCircle,
} from "react-icons/fi";

const sections = [
  {
    icon: FiFileText,
    title: "1. Introduction",
    content: (
      <>
        <p>
          Welcome to <strong>Cheon</strong>. These Terms & Conditions govern
          your use of our website, products, services, and purchase of
          products from Cheon.
        </p>
        <p>
          By accessing our website or placing an order, you agree to be bound
          by these Terms & Conditions. If you do not agree with any part of
          these terms, please do not use our website.
        </p>
      </>
    ),
  },

  {
    icon: FiShoppingBag,
    title: "2. Products & Product Information",
    content: (
      <>
        <p>
          Cheon makes every effort to ensure that product descriptions,
          images, colors, sizes, measurements, and other information displayed
          on the website are accurate.
        </p>

        <ul>
          <li>
            Product colors may appear slightly different depending on your
            screen or device.
          </li>
          <li>
            Minor variations in fabric, texture, embroidery, print, or
            finishing may occur due to the nature of the manufacturing process.
          </li>
          <li>
            Product availability may change without prior notice.
          </li>
          <li>
            We reserve the right to discontinue any product at any time.
          </li>
        </ul>
      </>
    ),
  },

  {
    icon: FiCheckCircle,
    title: "3. Eligibility",
    content: (
      <p>
        By using Cheon's website, you confirm that you are legally capable of
        entering into a binding agreement under applicable laws. If you are
        purchasing on behalf of another person, you confirm that you have the
        authority to do so.
      </p>
    ),
  },

  {
    icon: FiShoppingBag,
    title: "4. Orders",
    content: (
      <>
        <p>
          When you place an order with Cheon, you agree to provide accurate
          and complete information required for processing and delivery.
        </p>

        <ul>
          <li>
            An order is considered successfully placed after payment
            confirmation and order confirmation from Cheon.
          </li>
          <li>
            We reserve the right to cancel or refuse an order in certain
            circumstances.
          </li>
          <li>
            Orders may be cancelled if a product is unavailable, incorrectly
            priced, or if fraudulent activity is suspected.
          </li>
          <li>
            If we cancel a prepaid order, the eligible amount will be refunded
            through the applicable payment method.
          </li>
        </ul>
      </>
    ),
  },

  {
    icon: FiCreditCard,
    title: "5. Pricing & Payments",
    content: (
      <>
        <p>
          All prices displayed on the Cheon website are shown in Indian Rupees
          (INR), unless otherwise stated.
        </p>

        <ul>
          <li>
            Prices may be changed at any time without prior notice.
          </li>
          <li>
            Applicable taxes and delivery charges, where applicable, will be
            displayed during checkout.
          </li>
          <li>
            Payment must be successfully completed before an order is
            processed.
          </li>
          <li>
            Cheon does not store your complete debit or credit card details.
          </li>
        </ul>

        <p>
          Payments may be processed through third-party payment service
          providers. Their respective terms and policies may also apply.
        </p>
      </>
    ),
  },

  {
    icon: FiTruck,
    title: "6. Shipping & Delivery",
    content: (
      <>
        <p>
          We aim to dispatch orders within the estimated processing time
          mentioned on the website. Delivery timelines may vary depending on
          the destination, courier availability, weather, holidays, or other
          circumstances beyond our control.
        </p>

        <ul>
          <li>
            Delivery estimates are not guaranteed delivery dates.
          </li>
          <li>
            Customers are responsible for providing a complete and accurate
            shipping address.
          </li>
          <li>
            Cheon is not responsible for delays caused by incorrect address
            information provided by the customer.
          </li>
          <li>
            If an order is returned because of an incorrect or incomplete
            address, additional shipping charges may apply.
          </li>
        </ul>
      </>
    ),
  },

  {
    icon: FiPackage,
    title: "7. Order Inspection",
    content: (
      <>
        <p>
          We recommend that you inspect your package immediately after
          delivery.
        </p>

        <p>
          If you receive an item that appears damaged, incorrect, or defective,
          please contact our customer support team as soon as possible with
          your order details and relevant photographs or videos.
        </p>

        <p>
          Claims may be reviewed according to our applicable return and
          exchange policy.
        </p>
      </>
    ),
  },

  {
    icon: FiRefreshCw,
    title: "8. Returns & Exchanges",
    content: (
      <>
        <p>
          Returns and exchanges are subject to Cheon's current Return &
          Exchange Policy.
        </p>

        <ul>
          <li>
            Items must meet the eligibility requirements specified in our
            return policy.
          </li>
          <li>
            Products must generally be unused and in their original condition
            with applicable tags and packaging intact.
          </li>
          <li>
            Certain products may not be eligible for return or exchange.
          </li>
          <li>
            Return requests must be submitted within the applicable return
            period.
          </li>
        </ul>

        <p>
          Please review our Return & Exchange Policy before placing an order.
        </p>
      </>
    ),
  },

  {
    icon: FiShield,
    title: "9. User Accounts",
    content: (
      <>
        <p>
          If you create an account with Cheon, you are responsible for
          maintaining the confidentiality of your login credentials.
        </p>

        <ul>
          <li>
            You should keep your password confidential.
          </li>
          <li>
            You should immediately notify us if you suspect unauthorized access
            to your account.
          </li>
          <li>
            You are responsible for activities performed through your account.
          </li>
        </ul>
      </>
    ),
  },

  {
    icon: FiAlertCircle,
    title: "10. Prohibited Activities",
    content: (
      <>
        <p>
          You agree not to misuse the Cheon website or services. This includes,
          but is not limited to:
        </p>

        <ul>
          <li>Using the website for unlawful purposes.</li>
          <li>
            Attempting to gain unauthorized access to our systems or servers.
          </li>
          <li>
            Uploading or transmitting malicious software or harmful content.
          </li>
          <li>
            Using automated systems to scrape or collect website information
            without permission.
          </li>
          <li>
            Attempting fraudulent transactions or using another person's
            payment information without authorization.
          </li>
        </ul>
      </>
    ),
  },

  {
    icon: FiFileText,
    title: "11. Intellectual Property",
    content: (
      <>
        <p>
          All content available on the Cheon website, including but not limited
          to logos, brand names, photographs, product images, graphics, videos,
          designs, text, and website layouts, is owned by or licensed to
          Cheon unless otherwise stated.
        </p>

        <p>
          You may not reproduce, distribute, modify, copy, sell, or commercially
          exploit our content without prior written permission.
        </p>
      </>
    ),
  },

  {
    icon: FiShield,
    title: "12. Privacy",
    content: (
      <p>
        Your privacy is important to us. Personal information collected through
        our website may be used to process orders, provide customer support,
        communicate with you, improve our services, and fulfil legal or
        regulatory requirements.
      </p>
    ),
  },

  {
    icon: FiAlertCircle,
    title: "13. Disclaimer",
    content: (
      <>
        <p>
          We make reasonable efforts to keep our website accurate and
          available. However, we do not guarantee that the website will always
          be uninterrupted, error-free, secure, or completely accurate.
        </p>

        <p>
          To the extent permitted by applicable law, Cheon will not be liable
          for losses resulting from circumstances beyond our reasonable
          control.
        </p>
      </>
    ),
  },

  {
    icon: FiGlobe,
    title: "14. Third-Party Services",
    content: (
      <p>
        Our website may use third-party services such as payment processors,
        shipping partners, analytics providers, authentication services, or
        other external platforms. Your use of such services may be subject to
        their own terms and privacy policies.
      </p>
    ),
  },

  {
    icon: FiFileText,
    title: "15. Changes to These Terms",
    content: (
      <p>
        Cheon may update or modify these Terms & Conditions from time to time.
        Any changes will become effective when the updated terms are published
        on this website. We encourage you to review this page periodically.
      </p>
    ),
  },

  {
    icon: FiMail,
    title: "16. Contact Us",
    content: (
      <>
        <p>
          If you have any questions regarding these Terms & Conditions,
          orders, products, or our services, please contact our customer
          support team.
        </p>

        <div className="mt-5 rounded-2xl bg-neutral-50 p-5 ">
          <p className="font-medium text-neutral-900 ">
            Cheon
          </p>

          <p className="mt-2 text-sm text-neutral-600 ">
            Email: support@yourdomain.com
          </p>

          <p className="mt-1 text-sm text-neutral-600 ">
            Website: yourdomain.com
          </p>
        </div>
      </>
    ),
  },
];

const TermsAndConditions = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900  ">
      
      {/* Hero */}
      <section className="border-b border-neutral-200 ">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-neutral-600   ">
              <FiFileText className="text-sm" />
              Legal Information
            </div>

            <h1 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
              Terms &{" "}
              <span className="font-medium">
                Conditions
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg ">
              Please read these terms carefully before using the Cheon website
              or purchasing our products.
            </p>

            <p className="mt-5 text-xs uppercase tracking-[0.15em] text-neutral-400">
              Last updated: August 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[240px_1fr]">
            
            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                  On this page
                </p>

                <nav className="space-y-2">
                  {sections.map((section, index) => (
                    <a
                      key={section.title}
                      href={`#section-${index + 1}`}
                      className="block border-l border-neutral-200 py-1 pl-4 text-sm text-neutral-500 transition hover:border-neutral-900 hover:text-neutral-900   "
                    >
                      {section.title.replace(/^\d+\.\s/, "")}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="max-w-3xl">
              <div className="mb-12 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8  ">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white ">
                    <FiCheckCircle />
                  </div>

                  <div>
                    <h2 className="text-base font-semibold">
                      Please read before shopping
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-neutral-600 ">
                      By browsing Cheon or placing an order, you acknowledge
                      that you have read and accepted these Terms & Conditions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-12">
                {sections.map((section, index) => {
                  const Icon = section.icon;

                  return (
                    <article
                      key={section.title}
                      id={`section-${index + 1}`}
                      className="scroll-mt-28 border-b border-neutral-200 pb-12 last:border-b-0 "
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-800  ">
                          <Icon size={18} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                            {section.title}
                          </h2>

                          <div className="mt-5 space-y-4 text-sm leading-7 text-neutral-600 sm:text-base ">
                            {section.content}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Bottom */}
              <div className="mt-4 rounded-3xl bg-neutral-900 p-7 text-white sm:p-9  ">
                <div className="flex items-start gap-4">
                  <FiMail className="mt-1 shrink-0 text-xl" />

                  <div>
                    <h3 className="text-lg font-semibold">
                      Need help?
                    </h3>

                    <p className="mt-2 text-sm leading-6 opacity-70">
                      If you have any questions about these Terms & Conditions,
                      please reach out to our support team.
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

    </main>
  );
};

export default TermsAndConditions;