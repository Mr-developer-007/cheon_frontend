"use client";

import React from "react";
import { FaCookie } from "react-icons/fa";
import { FiAlertCircle, FiCreditCard, FiDatabase, FiGlobe, FiLock, FiMail, FiRefreshCw, FiShield, FiShoppingBag, FiTruck, FiUser } from "react-icons/fi";




const sections = [
  {
    icon: FiShield,
    title: "1. Introduction",
    content: (
      <>
        <p>
          At <strong>Cheon</strong>, we respect your privacy and are committed
          to protecting your personal information. This Privacy Policy
          explains how we collect, use, store, and protect information when you
          visit our website or purchase our products.
        </p>

        <p>
          By using the Cheon website, you acknowledge that you have read and
          understood this Privacy Policy.
        </p>
      </>
    ),
  },

  {
    icon: FiUser,
    title: "2. Information We Collect",
    content: (
      <>
        <p>
          We may collect information that you provide directly to us when you
          create an account, place an order, contact customer support, or
          interact with our website.
        </p>

        <h3 className="pt-2 font-semibold text-neutral-900">
          Personal Information
        </h3>

        <ul>
          <li>Your name</li>
          <li>Email address</li>
          <li>Phone number</li>
          <li>Billing and shipping address</li>
          <li>Order and purchase information</li>
          <li>Account information</li>
        </ul>

        <h3 className="pt-2 font-semibold text-neutral-900">
          Technical Information
        </h3>

        <ul>
          <li>IP address</li>
          <li>Browser type and device information</li>
          <li>Operating system</li>
          <li>Pages visited on our website</li>
          <li>Referring website or source</li>
        </ul>
      </>
    ),
  },

  {
    icon: FiShoppingBag,
    title: "3. Information Related to Your Orders",
    content: (
      <>
        <p>
          When you place an order with Cheon, we collect information necessary
          to process and fulfil your purchase.
        </p>

        <ul>
          <li>Products purchased</li>
          <li>Order amount</li>
          <li>Shipping address</li>
          <li>Contact information</li>
          <li>Order status and history</li>
          <li>Return or exchange information</li>
        </ul>

        <p>
          This information helps us process your order, arrange delivery,
          provide customer support, and manage returns or exchanges.
        </p>
      </>
    ),
  },

  {
    icon: FiCreditCard,
    title: "4. Payment Information",
    content: (
      <>
        <p>
          Payments made through our website may be processed by third-party
          payment service providers.
        </p>

        <p>
          Cheon does not intentionally store your complete debit card, credit
          card, UPI, or banking credentials on our own servers.
        </p>

        <p>
          Payment providers may collect and process payment information
          according to their own privacy policies and security practices.
        </p>
      </>
    ),
  },

  {
    icon: FiDatabase,
    title: "5. How We Use Your Information",
    content: (
      <>
        <p>
          We may use the information we collect for the following purposes:
        </p>

        <ul>
          <li>To process and deliver your orders.</li>
          <li>To manage your account.</li>
          <li>To provide customer support.</li>
          <li>To process returns, refunds, and exchanges.</li>
          <li>To communicate with you about your orders.</li>
          <li>To improve our website, products, and services.</li>
          <li>To detect and prevent fraudulent activity.</li>
          <li>To comply with applicable legal requirements.</li>
        </ul>
      </>
    ),
  },

  {
    icon: FiMail,
    title: "6. Communications",
    content: (
      <>
        <p>
          We may contact you using the information you provide for
          transactional and service-related purposes.
        </p>

        <ul>
          <li>Order confirmations</li>
          <li>Shipping and delivery updates</li>
          <li>Payment notifications</li>
          <li>Return and exchange updates</li>
          <li>Customer support responses</li>
        </ul>

        <p>
          Where applicable, you may also receive promotional communications.
          You can opt out of marketing communications at any time.
        </p>
      </>
    ),
  },

  {
    icon: FiTruck,
    title: "7. Sharing Your Information",
    content: (
      <>
        <p>
          We do not sell your personal information to third parties.
        </p>

        <p>
          We may share necessary information with trusted service providers
          that help us operate our business, including:
        </p>

        <ul>
          <li>Payment processing providers</li>
          <li>Shipping and delivery partners</li>
          <li>Website hosting providers</li>
          <li>Analytics and technology providers</li>
          <li>Customer support services</li>
        </ul>

        <p>
          These parties receive only the information reasonably necessary to
          perform their services.
        </p>
      </>
    ),
  },

  {
    icon: FiLock,
    title: "8. Data Security",
    content: (
      <>
        <p>
          We take reasonable technical and organizational measures to protect
          your personal information from unauthorized access, misuse, loss,
          alteration, or disclosure.
        </p>

        <p>
          However, no method of transmitting or storing information online can
          be guaranteed to be completely secure.
        </p>
      </>
    ),
  },

  {
    icon: FaCookie,
    title: "9. Cookies & Similar Technologies",
    content: (
      <>
        <p>
          Cheon may use cookies and similar technologies to improve your
          browsing experience and understand how visitors use our website.
        </p>

        <p>Cookies may help us:</p>

        <ul>
          <li>Remember your preferences.</li>
          <li>Keep you signed in.</li>
          <li>Maintain shopping cart functionality.</li>
          <li>Understand website usage.</li>
          <li>Improve website performance.</li>
        </ul>

        <p>
          You can manage or disable cookies through your browser settings.
          Disabling certain cookies may affect some website functionality.
        </p>
      </>
    ),
  },

  {
    icon: FiGlobe,
    title: "10. Third-Party Links",
    content: (
      <p>
        Our website may contain links to third-party websites or services.
        Cheon is not responsible for the privacy practices, content, or
        security of external websites. We recommend reviewing their privacy
        policies before providing personal information.
      </p>
    ),
  },

  {
    icon: FiUser,
    title: "11. Your Privacy Rights",
    content: (
      <>
        <p>
          Depending on applicable law, you may have certain rights regarding
          your personal information.
        </p>

        <ul>
          <li>Request access to your personal information.</li>
          <li>Request correction of inaccurate information.</li>
          <li>Request deletion of certain information.</li>
          <li>Request information about how your data is used.</li>
          <li>Withdraw consent where applicable.</li>
          <li>Opt out of certain marketing communications.</li>
        </ul>

        <p>
          To make a privacy-related request, please contact our support team.
        </p>
      </>
    ),
  },

  {
    icon: FiRefreshCw,
    title: "12. Data Retention",
    content: (
      <p>
        We retain personal information only for as long as reasonably
        necessary to provide our services, fulfil transactions, maintain
        business records, resolve disputes, prevent fraud, and comply with
        applicable legal obligations.
      </p>
    ),
  },

  {
    icon: FiAlertCircle,
    title: "13. Children's Privacy",
    content: (
      <p>
        Our website is intended for general consumers and is not specifically
        directed toward children. We do not knowingly collect personal
        information from children where prohibited by applicable law.
      </p>
    ),
  },

  {
    icon: FiRefreshCw,
    title: "14. Changes to This Privacy Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time to reflect changes
        in our services, technology, business practices, or legal requirements.
        The updated version will be published on this page with a revised
        effective date.
      </p>
    ),
  },

  {
    icon: FiMail,
    title: "15. Contact Us",
    content: (
      <>
        <p>
          If you have questions, concerns, or requests regarding this Privacy
          Policy or how Cheon handles your personal information, please contact
          us.
        </p>

        <div className="mt-6 rounded-2xl bg-neutral-50 p-5">
          <p className="font-semibold text-neutral-900">
            Cheon
          </p>

          <div className="mt-3 space-y-2 text-sm text-neutral-600">
            <p>Email: support@yourdomain.com</p>
            <p>Website: yourdomain.com</p>
          </div>
        </div>
      </>
    ),
  },
];

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-white text-neutral-900">

      {/* Hero */}
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
              <FiShield />
              Privacy & Security
            </div>

            <h1 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
              Privacy{" "}
              <span className="font-medium">
                Policy
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
              Your privacy matters to us. Learn how Cheon collects, uses,
              protects, and manages your personal information.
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
                      href={`#privacy-section-${index + 1}`}
                      className="block border-l border-neutral-200 py-1 pl-4 text-sm text-neutral-500 transition hover:border-neutral-900 hover:text-neutral-900"
                    >
                      {section.title.replace(/^\d+\.\s/, "")}
                    </a>
                  ))}
                </nav>

              </div>
            </aside>

            {/* Main */}
            <div className="max-w-3xl">

              {/* Intro Card */}
              <div className="mb-12 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">

                <div className="flex gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                    <FiLock />
                  </div>

                  <div>
                    <h2 className="text-base font-semibold text-neutral-900">
                      Your privacy is important
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-neutral-600">
                      We only collect information that helps us provide,
                      improve, and secure your shopping experience with Cheon.
                    </p>
                  </div>

                </div>

              </div>

              {/* Sections */}
              <div className="space-y-12">

                {sections.map((section, index) => {
                  const Icon = section.icon;

                  return (
                    <article
                      key={section.title}
                      id={`privacy-section-${index + 1}`}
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

              {/* Contact */}
              <div className="mt-4 rounded-3xl bg-neutral-900 p-7 text-white sm:p-9">

                <div className="flex items-start gap-4">

                  <FiMail className="mt-1 shrink-0 text-xl" />

                  <div>

                    <h3 className="text-lg font-semibold">
                      Questions about your privacy?
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-white/60">
                      Our support team is here to help with privacy questions,
                      data requests, or concerns about your information.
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

export default PrivacyPolicy;

