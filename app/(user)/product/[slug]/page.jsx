"use client";

import Loader from "@/components/Loader";
import { base_url } from "@/components/utlis";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import {
  FiCheck,
  FiChevronDown,
  FiHeart,
  FiMinus,
  FiPlus,
  FiRefreshCw,
  FiShield,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";

import "swiper/css";
import "swiper/css/pagination";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { addCart } from "@/components/Store/userSlice";
import { toggle } from "@/components/Store/LoginPopup";

const ProductPage = () => {
  const params = useParams();
  const router = useRouter();
const {isAuthenticated,userData} =useSelector(state=>state.user)
  const slug = Array.isArray(params?.slug)
    ? params.slug[0]
    : params?.slug;

  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [activeVariant, setActiveVariant] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [error, setError] = useState("");
const dispatch = useDispatch()
  useEffect(() => {
    if (!slug) return;
     window.scrollTo({
    top: 0,
    left: 0,
    behavior: "auto",
  });


    const controller = new AbortController();

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${base_url}/all/product/single/${encodeURIComponent(slug)}`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok || !result?.success || !result?.data) {
          throw new Error(
            result?.message || "Unable to load this product."
          );
        }

        const fetchedProduct = result.data;

        const productVariants = Array.isArray(
          fetchedProduct?.variants
        )
          ? fetchedProduct.variants
          : [];

        const firstAvailableVariant =
          productVariants.find(
            (variant) =>
              variant?.isActive &&
              Number(variant?.stock) > 0
          ) ||
          productVariants[0] ||
          null;

        const firstProductImage =
          fetchedProduct?.thumbnail ||
          fetchedProduct?.images?.[0] ||
          "";

        setProduct(fetchedProduct);
        setActiveVariant(firstAvailableVariant);
        setActiveImage(firstProductImage);
      } catch (fetchError) {
        if (fetchError?.name !== "AbortError") {
          console.error(fetchError);

          setProduct(null);
          setError(
            fetchError?.message ||
              "Something went wrong while loading the product."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => controller.abort();
  }, [slug]);

  const allImages = useMemo(() => {
    if (!product) return [];

    const productImages = Array.isArray(product?.images)
      ? product.images
      : [];

    const variantImages = Array.isArray(
      activeVariant?.images
    )
      ? activeVariant.images
      : [];

    return [
      product?.thumbnail,
      ...variantImages,
      ...productImages,
    ].filter(
      (image, index, images) =>
        isValidImage(image) &&
        images.indexOf(image) === index
    );
  }, [product, activeVariant]);

  const variants = Array.isArray(product?.variants)
    ? product.variants
    : [];

 
  const sellingPrice = Number(activeVariant?.mrp || 0);

  const originalPrice = Number(
    activeVariant?.basePrice || sellingPrice
  );

  const hasDiscount =
    originalPrice > sellingPrice && sellingPrice > 0;

  const savedAmount = hasDiscount
    ? originalPrice - sellingPrice
    : 0;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((originalPrice - sellingPrice) /
          originalPrice) *
          100
      )
    : 0;

  const stock = Number(activeVariant?.stock || 0);

  const isOutOfStock =
    variants.length > 0 &&
    (!activeVariant ||
      !activeVariant?.isActive ||
      stock <= 0);

  const maximumQuantity = Math.min(
    stock > 0 ? stock : 1,
    10
  );

  const handleVariantChange = (variant) => {
    setActiveVariant(variant);
    setQuantity(1);

    const variantImage = Array.isArray(variant?.images)
      ? variant.images.find(isValidImage)
      : null;

    setActiveImage(
      variantImage ||
        product?.thumbnail ||
        product?.images?.[0] ||
        ""
    );
  };

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(1, current - 1)
    );
  };

  const increaseQuantity = () => {
    setQuantity((current) =>
      Math.min(maximumQuantity, current + 1)
    );
  };

  const createCartItem = () => {
    return {
      product: product?._id,
      variantId: activeVariant?._id,
      quantity
    };
  };

  const handleAddToCart = async() => {

    if (!isAuthenticated){
      dispatch(toggle(true))
      return
    }
    if (!product || isOutOfStock) return;

    const cartItem = createCartItem();


try {
  const response = await fetch(`${base_url}/cart/add-to-cart`,{
    method:"POST",
    credentials: "include",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(cartItem)


  })

  const data = await response.json();
  if(data.success){
    toast.success(data.message)
    dispatch(addCart())
    router.push("/cart")
  }
 else{
      toast.error(data.message)

 }
  
} catch (error) {
        toast.error(error.response.data.message)

}

  

   
  };

  const handleBuyNow = () => {
     if (!isAuthenticated){
      dispatch(toggle(true))
      return
    }
    if (!product || isOutOfStock) return;

    const cartItem = createCartItem();

    console.log("Buy now:", cartItem);
    
 const query = encodeURIComponent(
    JSON.stringify(cartItem)
  );


    router.push(`/buy?item=${query}`);
  };

  if (loading) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#f8f7f4]">
        <Loader />
      </div>
    );
  }

  if (error || !product) {
    return (
      <ProductError
        message={
          error ||
          "The product you are looking for could not be found."
        }
      />
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7f4] pb-16 text-zinc-900 selection:bg-zinc-950 selection:text-white sm:pb-20 lg:pb-24">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-10 xl:px-10">
        {/* Breadcrumb */}
        <nav className="mb-5 flex min-w-0 items-center gap-2 overflow-hidden text-[9px] font-semibold uppercase tracking-[0.15em] text-zinc-400 sm:mb-7 sm:text-[10px] lg:text-[11px]">
          <Link
            href="/"
            className="shrink-0 transition hover:text-zinc-950"
          >
            Home
          </Link>

          <span className="shrink-0 text-zinc-300">/</span>

          {product?.category?.title && (
            <>
              <Link
                href={`/${product?.category?.slug || ""}`}
                className="shrink-0 capitalize transition hover:text-zinc-950"
              >
                {product.category.title}
              </Link>

              <span className="shrink-0 text-zinc-300">
                /
              </span>
            </>
          )}

          <span className="truncate capitalize text-zinc-700">
            {product.title}
          </span>
        </nav>

        <section className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,0.92fr)] lg:gap-10 xl:gap-14 2xl:gap-16">
          {/* Gallery */}
          <div className="min-w-0">
            {/* Mobile and tablet gallery */}
            <div className="overflow-hidden rounded-[1.5rem] bg-[#ebe9e4] shadow-[0_20px_60px_rgba(0,0,0,0.055)] lg:hidden">
              {allImages.length > 0 ? (
                <Swiper
                  loop={allImages.length > 1}
                  centeredSlides
                  autoplay={{
                    delay: 3500,
                    disableOnInteraction: false,
                  }}
                  pagination={{
                    clickable: true,
                  }}
                  modules={[Autoplay, Pagination]}
                  className="premium-product-swiper"
                >
                  {allImages.map((image, index) => (
                    <SwiperSlide
                      key={`${image}-${index}`}
                    >
                      <div className="relative aspect-[4/5] w-full sm:aspect-[5/6]">
                        <Image
                          src={image}
                          alt={`${product.title} image ${
                            index + 1
                          }`}
                          fill
                          priority={index === 0}
                          sizes="100vw"
                          className="object-cover"
                        />

                        {index === 0 && (
                          <ProductBadges
                            product={product}
                            hasDiscount={hasDiscount}
                            discountPercentage={
                              discountPercentage
                            }
                          />
                        )}
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              ) : (
                <div className="flex aspect-[4/5] items-center justify-center text-sm text-zinc-400">
                  No product image available
                </div>
              )}
            </div>

            {/* Mobile wishlist */}
            <div className="mt-4 flex items-center justify-between gap-4 lg:hidden">
              <div className="flex flex-wrap gap-2">
                {product?.isNewArrival && (
                  <Badge light>New arrival</Badge>
                )}

                {product?.isBestSeller && (
                  <Badge>Bestseller</Badge>
                )}

                {hasDiscount && (
                  <Badge accent>
                    {discountPercentage}% off
                  </Badge>
                )}
              </div>

              <WishlistButton
                wishlisted={wishlisted}
                onClick={() =>
                  setWishlisted(
                    (current) => !current
                  )
                }
              />
            </div>

            {/* Desktop gallery */}
            <div className="hidden min-w-0 grid-cols-[82px_minmax(0,1fr)] gap-4 lg:grid xl:grid-cols-[92px_minmax(0,1fr)]">
              {/* Thumbnails */}
              <div className="max-h-[720px] space-y-3 overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:max-h-[800px]">
                {allImages.map((image, index) => {
                  const selected =
                    activeImage === image;

                  return (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() =>
                        setActiveImage(image)
                      }
                      aria-label={`Show image ${
                        index + 1
                      }`}
                      aria-pressed={selected}
                      className={`relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#ebe9e4] transition-all duration-300 ${
                        selected
                          ? "ring-2 ring-zinc-950 ring-offset-2 ring-offset-[#f8f7f4]"
                          : "opacity-60 ring-1 ring-black/[0.05] hover:opacity-100 hover:ring-black/20"
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${product.title} thumbnail ${
                          index + 1
                        }`}
                        fill
                        sizes="92px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Main desktop image */}
              <div className="group relative min-h-[640px] overflow-hidden rounded-[2rem] bg-[#ebe9e4] shadow-[0_30px_100px_rgba(0,0,0,0.065)] xl:min-h-[760px] 2xl:min-h-[820px]">
                {activeImage ? (
                  <Image
                    src={activeImage}
                    alt={product.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                    No product image available
                  </div>
                )}

                <ProductBadges
                  product={product}
                  hasDiscount={hasDiscount}
                  discountPercentage={
                    discountPercentage
                  }
                />

                <div className="absolute right-5 top-5 z-10">
                  <WishlistButton
                    wishlisted={wishlisted}
                    onClick={() =>
                      setWishlisted(
                        (current) => !current
                      )
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Product information */}
          <aside className="min-w-0 lg:sticky lg:top-5">
            <div className="rounded-[1.75rem] border border-black/[0.055] bg-white p-5 shadow-[0_30px_100px_rgba(0,0,0,0.055)] sm:p-7 lg:p-6 xl:rounded-[2rem] xl:p-9">
              {/* Category and title */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/${product?.category?.slug || ""}`}
                    className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9a6040] transition hover:text-zinc-950 sm:text-[10px]"
                  >
                    {product?.category?.title ||
                      "Premium collection"}
                  </Link>

                  {product?.productfor && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-zinc-300" />

                      <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-zinc-400 sm:text-[10px]">
                        For {product.productfor}
                      </span>
                    </>
                  )}
                </div>

                <h1 className="mt-3 break-words font-[Cormorant] text-[2.6rem] font-semibold capitalize leading-[0.92] tracking-[-0.03em] text-zinc-900 sm:text-5xl lg:text-[3.2rem] xl:text-[4.1rem]">
                  {product.title}
                </h1>

                {product.shortDescription && (
                  <p className="mt-4 text-sm leading-6 text-zinc-500 sm:text-[15px] sm:leading-7">
                    {product.shortDescription}
                  </p>
                )}
              </div>

              {/* Price */}
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-y border-black/[0.07] py-5 sm:mt-7 sm:py-6">
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="text-3xl font-semibold tracking-[-0.035em] text-zinc-950 sm:text-4xl">
                      ₹
                      {sellingPrice.toLocaleString(
                        "en-IN"
                      )}
                    </span>

                    {hasDiscount && (
                      <span className="text-sm font-medium text-zinc-400 line-through">
                        ₹
                        {originalPrice.toLocaleString(
                          "en-IN"
                        )}
                      </span>
                    )}
                  </div>

                  {hasDiscount && (
                    <p className="mt-2 text-xs font-semibold text-emerald-700">
                      Save ₹
                      {savedAmount.toLocaleString(
                        "en-IN"
                      )}
                    </p>
                  )}
                </div>

                {hasDiscount && (
                  <span className="rounded-full bg-[#f3e5dc] px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.17em] text-[#95512f] sm:px-4 sm:text-[10px]">
                    {discountPercentage}% off
                  </span>
                )}
              </div>

              {/* Variants */}
              {variants.length > 0 && (
                <div className="mt-6 sm:mt-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-zinc-800 sm:text-xs">
                      Select{" "}
                      {activeVariant?.attributes
                        ?.itemtype || "size"}
                    </p>

                    <span
                      className={`text-[11px] font-semibold sm:text-xs ${
                        isOutOfStock
                          ? "text-red-500"
                          : "text-emerald-700"
                      }`}
                    >
                      {isOutOfStock
                        ? "Out of stock"
                        : `${stock} available`}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {variants.map((variant) => {
                      const selected =
                        String(
                          activeVariant?._id
                        ) === String(variant?._id);

                      const unavailable =
                        !variant?.isActive ||
                        Number(variant?.stock) <= 0;

                      return (
                        <button
                          key={
                            variant?._id ||
                            variant?.sku
                          }
                          type="button"
                          disabled={unavailable}
                          onClick={() =>
                            handleVariantChange(
                              variant
                            )
                          }
                          className={`relative min-w-14 rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                            selected
                              ? "border-zinc-950 bg-zinc-950 text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
                              : "border-black/10 bg-white text-zinc-700 hover:border-zinc-950"
                          } ${
                            unavailable
                              ? "cursor-not-allowed opacity-35 line-through"
                              : ""
                          }`}
                        >
                          {variant?.attributes
                            ?.value || "One"}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Product chips */}
              <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                {product?.wearType && (
                  <ProductChip>
                    {product.wearType} wear
                  </ProductChip>
                )}

                {product?.productfor && (
                  <ProductChip>
                    {product.productfor}
                  </ProductChip>
                )}

                {product?.isFeatured && (
                  <ProductChip>Featured</ProductChip>
                )}
              </div>

              {/* Quantity */}
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-black/[0.05] bg-[#f6f5f2] px-4 py-3 sm:mt-7">
                <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-zinc-700 sm:text-[11px]">
                  Quantity
                </span>

                <div className="flex items-center gap-3 sm:gap-4">
                  <QuantityButton
                    label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={decreaseQuantity}
                  >
                    <FiMinus size={14} />
                  </QuantityButton>

                  <span className="min-w-5 text-center text-sm font-bold">
                    {quantity}
                  </span>

                  <QuantityButton
                    label="Increase quantity"
                    disabled={
                      isOutOfStock ||
                      quantity >= maximumQuantity
                    }
                    onClick={increaseQuantity}
                  >
                    <FiPlus size={14} />
                  </QuantityButton>
                </div>
              </div>

              {/* Purchase buttons */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className="h-13 rounded-full border border-zinc-950 bg-white px-5 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-950 transition-all duration-300 hover:bg-zinc-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:text-xs"
                >
                  Buy now
                </button>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="flex h-13 items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_15px_35px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-35 sm:text-xs"
                >
                  <FiShoppingBag size={17} />

                  {isOutOfStock
                    ? "Out of stock"
                    : "Add to bag"}
                </button>
              </div>

              {/* Trust cards */}
              <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-black/[0.06]">
                <TrustItem
                  icon={FiTruck}
                  title="Free shipping"
                  text="On eligible orders"
                />

                <TrustItem
                  icon={FiRefreshCw}
                  title="Easy returns"
                  text="Simple return process"
                />

                <TrustItem
                  icon={FiShield}
                  title="Secure checkout"
                  text="Protected payments"
                />

                <TrustItem
                  icon={FiCheck}
                  title="Quality checked"
                  text="Carefully inspected"
                />
              </div>

              {/* Accordions */}
              <div className="mt-7 border-t border-black/[0.07] sm:mt-8">
                {product.description && (
                  <Accordion
                    title="Product description"
                    defaultOpen
                  >
                    <p className="whitespace-pre-line text-sm leading-7 text-zinc-500">
                      {product.description}
                    </p>
                  </Accordion>
                )}

                {product?.features &&
                  Object.keys(product.features)
                    .length > 0 && (
                    <Accordion title="Specifications">
                      <div>
                        {Object.entries(
                          product.features
                        ).map(([key, value]) => (
                          <div
                            key={key}
                            className="flex items-start justify-between gap-6 border-b border-black/[0.06] py-3.5 last:border-none"
                          >
                            <span className="text-sm capitalize text-zinc-400">
                              {formatFeatureKey(key)}
                            </span>

                            <span className="max-w-[55%] break-words text-right text-sm font-semibold capitalize text-zinc-800">
                              {String(value)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </Accordion>
                  )}

                {Array.isArray(product?.details) &&
                  product.details.length > 0 && (
                    <Accordion title="Details & care">
                      <ul className="space-y-3">
                        {product.details.map(
                          (detail, index) => (
                            <li
                              key={`${detail}-${index}`}
                              className="flex items-start gap-3 text-sm leading-6 text-zinc-500"
                            >
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a96a45]" />

                              <span>{detail}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </Accordion>
                  )}

                <Accordion title="Shipping & returns">
                  <div className="space-y-3 text-sm leading-6 text-zinc-500">
                    <p>
                      Orders are securely packed and
                      dispatched as quickly as possible.
                    </p>

                    <p>
                      Eligible products may be returned
                      according to your store return
                      policy.
                    </p>
                  </div>
                </Accordion>
              </div>

              {/* Tags */}
              {Array.isArray(product?.tags) &&
                product.tags.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-black/[0.07] pt-6">
                    {product.tags.map(
                      (tag, index) => (
                        <span
                          key={`${tag}-${index}`}
                          className="text-[10px] font-semibold text-zinc-400 sm:text-[11px]"
                        >
                          #{String(tag).trim()}
                        </span>
                      )
                    )}
                  </div>
                )}
            </div>
          </aside>
        </section>

        {/* Related collections */}
        {Array.isArray(product?.collections) &&
          product.collections.length > 0 && (
            <section className="mt-12 overflow-hidden rounded-[1.75rem] bg-[#ebe6de] px-5 py-9 sm:mt-16 sm:px-8 sm:py-12 lg:rounded-[2rem] lg:px-10 lg:py-14">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-zinc-500 sm:text-[10px]">
                  Discover more
                </p>

                <h2 className="mt-3 font-[Cormorant] text-4xl font-semibold leading-none text-zinc-900 sm:text-5xl">
                  Explore our collections
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-500">
                  Discover more carefully selected
                  pieces from collections related to
                  this product.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {product.collections.map(
                  (collection) => (
                    <Link
                      key={collection._id}
                      href={`/collections/${collection._id}`}
                      className="rounded-full border border-black/[0.08] bg-white px-5 py-3 text-xs font-semibold capitalize tracking-wide text-zinc-700 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white sm:px-6"
                    >
                      {collection.title}
                    </Link>
                  )
                )}
              </div>
            </section>
          )}
      </div>

      <style jsx global>{`
        .premium-product-swiper {
          width: 100%;
        }

        .premium-product-swiper .swiper-pagination {
          bottom: 15px !important;
        }

        .premium-product-swiper
          .swiper-pagination-bullet {
          width: 7px;
          height: 7px;
          background: #18181b;
          opacity: 0.3;
          transition: all 0.3s ease;
        }

        .premium-product-swiper
          .swiper-pagination-bullet-active {
          width: 24px;
          border-radius: 999px;
          opacity: 1;
        }
      `}</style>
    </main>
  );
};

export default ProductPage;

const ProductBadges = ({
  product,
  hasDiscount,
  discountPercentage,
}) => {
  return (
    <div className="absolute left-4 top-4 z-10 flex max-w-[75%] flex-wrap gap-2 sm:left-5 sm:top-5">
      {product?.isNewArrival && (
        <Badge light>New arrival</Badge>
      )}

      {product?.isBestSeller && (
        <Badge>Bestseller</Badge>
      )}

      {hasDiscount && (
        <Badge accent>
          {discountPercentage}% off
        </Badge>
      )}
    </div>
  );
};

const Badge = ({
  children,
  light = false,
  accent = false,
}) => {
  return (
    <span
      className={`rounded-full px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.16em] shadow-sm backdrop-blur sm:px-4 sm:py-2 sm:text-[9px] ${
        accent
          ? "bg-[#a65f39] text-white"
          : light
            ? "bg-white/95 text-zinc-900"
            : "bg-zinc-950 text-white"
      }`}
    >
      {children}
    </span>
  );
};

const WishlistButton = ({
  wishlisted,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        wishlisted
          ? "Remove from wishlist"
          : "Add to wishlist"
      }
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-white/95 text-zinc-900 shadow-sm backdrop-blur transition hover:scale-105 sm:h-12 sm:w-12"
    >
      <FiHeart
        size={19}
        className={
          wishlisted
            ? "fill-red-500 text-red-500"
            : ""
        }
      />
    </button>
  );
};

const ProductChip = ({ children }) => {
  return (
    <span className="rounded-full bg-[#f5f3ef] px-3.5 py-2 text-[10px] font-semibold capitalize text-zinc-600 sm:px-4 sm:text-[11px]">
      {children}
    </span>
  );
};

const QuantityButton = ({
  children,
  label,
  disabled,
  onClick,
}) => {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-9 w-9 place-items-center rounded-full bg-white text-zinc-800 shadow-sm transition hover:bg-zinc-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
};

const TrustItem = ({
  icon: Icon,
  title,
  text,
}) => {
  return (
    <div className="min-w-0 border-b border-r border-black/[0.06] p-3.5 transition hover:bg-[#f8f7f4] sm:p-4">
      <Icon
        size={18}
        className="text-zinc-800"
      />

      <p className="mt-3 truncate text-[10px] font-bold text-zinc-800 sm:text-xs">
        {title}
      </p>

      <p className="mt-1 text-[9px] leading-4 text-zinc-400 sm:text-[10px]">
        {text}
      </p>
    </div>
  );
};

const Accordion = ({
  title,
  children,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-black/[0.07]">
      <button
        type="button"
        onClick={() =>
          setOpen((current) => !current)
        }
        className="flex w-full items-center justify-between gap-5 py-5 text-left"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-zinc-800 sm:text-[11px]">
          {title}
        </span>

        <FiChevronDown
          size={17}
          className={`shrink-0 text-zinc-500 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-500 ease-in-out ${
          open
            ? "grid-rows-[1fr] pb-6 opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

const ProductError = ({ message }) => {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#f8f7f4] px-4">
      <div className="w-full max-w-md rounded-[2rem] border border-black/[0.06] bg-white p-7 text-center shadow-[0_25px_80px_rgba(0,0,0,0.07)] sm:p-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
          Product error
        </p>

        <h1 className="mt-3 font-[Cormorant] text-4xl font-semibold text-zinc-900">
          Product unavailable
        </h1>

        <p className="mt-3 text-sm leading-6 text-zinc-500">
          {message}
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full border border-black/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950"
          >
            Go home
          </Link>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-zinc-800"
          >
            Try again
          </button>
        </div>
      </div>
    </main>
  );
};

const isValidImage = (image) => {
  return (
    typeof image === "string" &&
    (image.startsWith("https://") ||
      image.startsWith("http://") ||
      image.startsWith("/"))
  );
};

const formatFeatureKey = (key) => {
  return String(key)
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .trim();
};

