"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiHeart,
  FiShoppingBag,
} from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { base_url } from "./utlis";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { GiReturnArrow } from "react-icons/gi";
import { toggle } from "./Store/LoginPopup";
import { addCart } from "./Store/userSlice";

const ProductCard = ({ product }) => {
const {isAuthenticated} = useSelector(state=>state.user)
const dispatch = useDispatch()
const router = useRouter()
  const variants = Array.isArray(product?.variants)
    ? product.variants
    : [];

  const getFirstVariant = () => {
    return (
      variants.find(
        (variant) =>
          variant.isActive && Number(variant.stock) > 0
      ) ||
      variants[0] ||
      null
    );
  };

  const [activeVariant, setActiveVariant] = useState(
    getFirstVariant()
  );

  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const productVariants = Array.isArray(product?.variants)
      ? product.variants
      : [];

    const firstAvailable =
      productVariants.find(
        (variant) =>
          variant.isActive && Number(variant.stock) > 0
      ) ||
      productVariants[0] ||
      null;

    setActiveVariant(firstAvailable);
  }, [product]);

  const productImage = useMemo(() => {
    const validVariantImage = activeVariant?.images?.find(
      (image) =>
        typeof image === "string" &&
        (image.startsWith("https://") ||
          image.startsWith("http://"))
    );

    return (
      validVariantImage ||
      product?.thumbnail ||
      "/placeholder.webp"
    );
  }, [activeVariant, product]);

  

  const sellingPrice = Number(activeVariant?.mrp || 0);
  const originalPrice = Number(
    activeVariant?.basePrice || 0
  );

  const hasDiscount =
    originalPrice > sellingPrice && sellingPrice > 0;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((originalPrice - sellingPrice) / originalPrice) *
          100
      )
    : 0;

  const isOutOfStock =
    !activeVariant ||
    !activeVariant.isActive ||
    Number(activeVariant.stock) <= 0;

  const handleAddToCart2 = () => {
    if (!activeVariant || isOutOfStock) return;

    const cartItem = {
      productId: product._id,
      variantId: activeVariant._id,
      sku: activeVariant.sku,
      size: activeVariant.attributes?.value,
      attributeType:
        activeVariant.attributes?.itemtype,
      price: sellingPrice,
      originalPrice,
      quantity: 1,
      image: productImage,
      title: product.title, 
    };

    // if (onAddToCart) {
    //   onAddToCart(cartItem);
    // } else {
    //   console.log("Cart item:", cartItem);
    // }
  };

  const createCartItem = () => {
    return {
      product: product?._id,
      variantId: activeVariant?._id,
      quantity:1
    };
  };

 const handleAddToCart = async() => {
    if (!product || isOutOfStock) return;


if(!isAuthenticated){
  dispatch(toggle(true))
  return 

}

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


  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white transition-all duration-500 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_20px_55px_rgba(0,0,0,0.09)]">
      {/* Image */}
      <div className="relative aspect-[5/6] overflow-hidden bg-[#f4f4f2]">
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full"
        >
          <img
            src={productImage}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </Link>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isNewArrival && (
            <span className="rounded-full bg-white/95 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-black shadow-sm backdrop-blur">
              New
            </span>
          )}

          {product.isBestSeller && (
            <span className="rounded-full bg-black px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-white shadow-sm">
              Bestseller
            </span>
          )}

          {discountPercentage > 0 && (
            <span className="rounded-full bg-red-600 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-white shadow-sm">
              {discountPercentage}% Off
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() =>
            setIsWishlisted((previous) => !previous)
          }
          aria-label="Add to wishlist"
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${
            isWishlisted
              ? "border-black bg-black text-white"
              : "border-white/70 bg-white/90 text-black hover:bg-black hover:text-white"
          }`}
        >
          <FiHeart
            size={15}
            className={isWishlisted ? "fill-current" : ""}
          />
        </button>

        {/* Desktop quick add */}
        <button
          type="button"
          disabled={isOutOfStock}
          onClick={handleAddToCart}
          className={`absolute bottom-3 left-3 right-3 hidden translate-y-3 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:flex ${
            isOutOfStock
              ? "cursor-not-allowed bg-white/65 text-black/35"
              : "bg-white/95 text-black hover:bg-black hover:text-white"
          }`}
        >
          <FiShoppingBag size={14} />

          {isOutOfStock
            ? "Out of stock"
            : "Quick add"}
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between gap-3">
          <p className="truncate text-[9px] font-medium uppercase tracking-[0.18em] text-black/40">
            {product.category?.title || "Collection"}
          </p>

          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              isOutOfStock
                ? "bg-red-400"
                : "bg-green-500"
            }`}
          />
        </div>

        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/product/${product.slug}`}
            className="min-w-0"
          >
            <h3 className="line-clamp-1 text-[15px] font-medium tracking-[-0.02em] text-black transition hover:text-black/60">
              {product.title}
            </h3>
          </Link>

          <Link
            href={`/product/${product.slug}`}
            aria-label="View product"
            className="shrink-0 text-black/35 transition hover:text-black"
          >
            <FiArrowUpRight size={16} />
          </Link>
        </div>

        {product.shortDescription && (
          <p className="mt-1 line-clamp-1 text-xs text-black/40">
            {product.shortDescription}
          </p>
        )}

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-base font-semibold tracking-tight text-black">
            ₹{sellingPrice.toLocaleString("en-IN")}
          </span>

          {hasDiscount && (
            <>
              <span className="text-xs text-black/35 line-through">
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>

              <span className="text-[10px] font-semibold text-green-700">
                Save ₹
                {(
                  originalPrice - sellingPrice
                ).toLocaleString("en-IN")}
              </span>
            </>
          )}
        </div>

        {/* Variant selector */}
        {variants.length > 0 && (
          <div className="mt-4 border-t border-black/[0.06] pt-3">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-black/45">
                Select{" "}
                {activeVariant?.attributes?.itemtype ||
                  "size"}
              </span>

              <span
                className={`text-[9px] font-medium ${
                  isOutOfStock
                    ? "text-red-500"
                    : "text-green-700"
                }`}
              >
                {isOutOfStock
                  ? "Out of stock"
                  : `${activeVariant.stock} left`}
              </span>
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {variants.map((variant) => {
                const isSelected =
                  String(activeVariant?._id) ===
                  String(variant._id);

                const variantOutOfStock =
                  !variant.isActive ||
                  Number(variant.stock) <= 0;

                return (
                  <button
                    key={variant._id || variant.sku}
                    type="button"
                    disabled={variantOutOfStock}
                    onClick={() =>
                      setActiveVariant(variant)
                    }
                    title={
                      variantOutOfStock
                        ? "Out of stock"
                        : `${variant.attributes?.itemtype || "Size"} ${variant.attributes?.value || ""}`
                    }
                    className={`relative flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg border px-2.5 text-[10px] font-medium transition-all duration-200 ${
                      isSelected
                        ? "border-black bg-black text-white"
                        : "border-black/10 bg-white text-black/60 hover:border-black hover:text-black"
                    } ${
                      variantOutOfStock
                        ? "cursor-not-allowed opacity-30"
                        : "cursor-pointer"
                    }`}
                  >
                    {variant.attributes?.value || "One"}

                    {variantOutOfStock && (
                      <span className="absolute h-px w-7 -rotate-45 bg-current" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

     
       

        {/* Mobile add button */}
        <button
          type="button"
          disabled={isOutOfStock}
          onClick={handleAddToCart}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition md:hidden ${
            isOutOfStock
              ? "cursor-not-allowed bg-black/[0.05] text-black/30"
              : "bg-black text-white hover:bg-neutral-800"
          }`}
        >
          <FiShoppingBag size={14} />

          {isOutOfStock
            ? "Out of stock"
            : "Add to cart"}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;