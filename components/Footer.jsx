"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FaArrowRight,
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa6";
import {
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlinePhone,
} from "react-icons/hi2";
import {
  SiAmericanexpress,
  SiMastercard,
  SiPaypal,
  SiVisa,
} from "react-icons/si";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCube, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cube";




const shopLinks = [
  { label: "New Arrivals", href: "/new-arrivals" },
   { label: "Top", href: "/products?type=top" },
  { label: "Bottom", href: "/products?type=bottom"  },
 
  { label: "Both", href: "/products" },
  // { label: "Best Sellers", href: "/best-sellers" },
];

const helpLinks = [
  { label: "Contact Us", href: "/contact" },
  // { label: "Shipping Information", href: "/shipping-policy" },
  { label: "Returns & Exchanges", href: "/return-policy" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Frequently Asked Questions", href: "/faq" },
];

const companyLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Journal", href: "/blogs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: FaFacebookF,
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    icon: FaPinterestP,
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: FaYoutube,
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-[#000000] text-white">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-28 top-28 h-72 w-72 rounded-full border border-[#c8a45d]/10" />
      <div className="pointer-events-none absolute -left-16 top-40 h-48 w-48 rounded-full border border-[#c8a45d]/10" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#7c1f2d]/10 blur-3xl" />

      {/* Newsletter section */}
      <div className="relative border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c8a45d]">
              The Cheon Edit
            </p>

            <h2 className="mt-4 max-w-xl font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Timeless style, delivered to your inbox.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              Be the first to discover new collections, private offers,
              styling inspiration and stories behind every Cheon creation.
            </p>
          </div>

          <div>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col border-b border-white/30 sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-3">
                <HiOutlineEnvelope className="shrink-0 text-xl text-[#c8a45d]" />

                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-transparent py-5 text-sm text-white outline-none placeholder:text-white/40"
                />
              </div>

              <button
                type="submit"
                className="group flex items-center justify-center gap-3 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#d5b978] transition hover:text-white sm:pl-8"
              >
                Subscribe
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>

            {subscribed && (
              <p className="mt-3 text-sm text-[#d5b978]">
                Thank you for joining the Cheon community.
              </p>
            )}

            <p className="mt-4 text-xs leading-5 text-white/40">
              By subscribing, you agree to receive Cheon updates and
              promotional communications.
            </p>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.8fr_0.8fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-block">
              <div className="flex bg-white gap-3 p-3 rounded-2xl">
            <Swiper
              effect="cube"
              grabCursor={true}
              loop={true}
              autoplay={{
                delay: 700,
                disableOnInteraction: false,
              }}
              cubeEffect={{
                shadow: false,
                slideShadows: false,
                shadowOffset: 10,
                shadowScale: 0.8,
              }}
              modules={[EffectCube, Autoplay]}
              className="mySmallCube"
            >
              {["C", "H", "E", "O", "N"].map((item) => (
                <SwiperSlide
                  key={item}
                  className="!flex items-center justify-center bg-black text-white rounded-xl"
                >
                  <p className="text-xl font-bold">{item}</p>
                </SwiperSlide>
              ))}
            </Swiper>

            <div>
              <h1 className="text-xl font-bold tracking-[0.25em] text-black">
                CHEON
              </h1>
              <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-500">
                Fashion Store
              </p>
            </div>
          </div>
            </Link>

            <p className="mt-7 text-sm leading-7 text-white/55">
              Cheon brings together Indian heritage, thoughtful craftsmanship
              and modern silhouettes to create clothing that feels timeless,
              personal and beautifully relevant.
            </p>

            <div className="mt-7 space-y-4 text-sm text-white/60">
              <a
                href="mailto:support@cheon.shop"
                className="flex items-center gap-3 transition hover:text-[#d5b978]"
              >
                <HiOutlineEnvelope className="text-lg text-[#c8a45d]" />
                support@cheon.shop
              </a>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 transition hover:text-[#d5b978]"
              >
                <HiOutlinePhone className="text-lg text-[#c8a45d]" />
                +91 98765 43210
              </a>

              <div className="flex items-start gap-3">
                <HiOutlineMapPin className="mt-0.5 shrink-0 text-lg text-[#c8a45d]" />
                <span>India</span>
              </div>
            </div>
          </div>

          {/* Shop links */}
          <FooterLinks title="Shop" links={shopLinks} />

          {/* Help links */}
          <FooterLinks title="Customer Care" links={helpLinks} />

          {/* Company links */}
          <FooterLinks title="Discover" links={companyLinks} />
        </div>

        {/* Social strip */}
        <div className="mt-14 flex flex-col gap-7 border-y border-white/10 py-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
              Follow our journey
            </p>

            <p className="mt-2 font-serif text-xl text-white">
              Wear the story. Share the tradition.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-sm text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8a45d] hover:bg-[#c8a45d] hover:text-black"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        
        <div className="flex flex-col gap-6 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs leading-6 text-white/40">
            © {new Date().getFullYear()} Cheon. All rights reserved. Crafted
            with tradition and purpose.
          </p>

          <div className="flex items-center gap-4 text-2xl text-white/60">
            <SiVisa title="Visa" />
            <SiMastercard title="Mastercard" />
            <SiAmericanexpress title="American Express" />
            <SiPaypal title="PayPal" />
          </div>
        </div>
      </div>

    </footer>
  );
};

const FooterLinks = ({ title, links }) => {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c8a45d]">
        {title}
      </h3>

      <ul className="mt-6 space-y-4">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
            >
              <span className="h-px w-0 bg-[#c8a45d] transition-all duration-300 group-hover:w-4" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Footer;