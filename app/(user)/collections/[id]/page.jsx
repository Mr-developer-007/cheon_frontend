"use client";

import ProductCard from "@/components/ProductCart";
import { base_url } from "@/components/utlis";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { FiArrowLeft, FiPackage } from "react-icons/fi";
import Link from "next/link";

const CollectionPage = () => {
const params = useParams();
const id = params?.id;

const [collection, setCollection] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
if (!id) return;


const controller = new AbortController();

const getCollection = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await fetch(
      `${base_url}/all/product/collection/${id}`,
      {
        signal: controller.signal,
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "Unable to fetch collection"
      );
    }

    setCollection(result.data);
  } catch (error) {
    if (error.name !== "AbortError") {
      console.error("Collection fetch error:", error);
      setError(
        error.message || "Something went wrong"
      );
      setCollection(null);
    }
  } finally {
    if (!controller.signal.aborted) {
      setLoading(false);
    }
  }
};

getCollection();

return () => controller.abort();


}, [id]);

if (loading) {
return <CollectionSkeleton />;
}

if (error) {
return ( <main className="flex min-h-[70vh] items-center justify-center bg-[#f8f7f4] px-4"> <div className="max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm"> <p className="text-lg font-semibold text-gray-900">
Unable to load collection </p>


      <p className="mt-2 text-sm leading-6 text-gray-500">
        {error}
      </p>

      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
      >
        <FiArrowLeft />
        Back to home
      </Link>
    </div>
  </main>
);


}

if (!collection) {
return ( <main className="flex min-h-[70vh] items-center justify-center bg-[#f8f7f4] px-4"> <div className="text-center"> <p className="text-xl font-semibold text-gray-900">
Collection not found </p>


      <Link
        href="/"
        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 underline underline-offset-4"
      >
        <FiArrowLeft />
        Return home
      </Link>
    </div>
  </main>
);


}

const products = Array.isArray(collection.product)
? collection.product
: [];

return ( <main className="min-h-screen bg-[#f8f7f4]">
{/* Collection Hero */} <section className="relative min-h-[400px] overflow-hidden md:min-h-[520px]"> <img
       src={collection.image}
       alt={collection.title}
       className="absolute inset-0 h-full w-full object-cover"
     />


    <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />

    <div className="relative z-10 flex min-h-[400px] items-end md:min-h-[520px]">
      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-16">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/70 transition hover:text-white"
        >
          <FiArrowLeft />
          Back to home
        </Link>

        <div className="max-w-2xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/65">
            Curated Collection
          </p>

          <h1 className="text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl md:text-7xl">
            {collection.title}
          </h1>

          {collection.des && (
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 md:text-base">
              {collection.des}
            </p>
          )}

          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
            <FiPackage />
            {products.length}{" "}
            {products.length === 1
              ? "Product"
              : "Products"}
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Products */}
  <section className="py-14 md:py-20">
    <div className="container mx-auto px-4 md:px-6">
      <div className="mb-10 flex flex-col gap-4 border-b border-black/10 pb-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-black/40">
            Shop the collection
          </p>

          <h2 className="text-2xl font-medium tracking-[-0.03em] text-black md:text-4xl">
            Explore all products
          </h2>
        </div>

        <p className="text-sm text-black/45">
          {products.length}{" "}
          {products.length === 1
            ? "item available"
            : "items available"}
        </p>
      </div>

      {products.length === 0 ? (
        <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-black/10 bg-white px-5 text-center">
          <div>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-black/[0.05] text-black/50">
              <FiPackage size={22} />
            </div>

            <p className="mt-5 text-lg font-medium text-black">
              No products available
            </p>

            <p className="mt-2 text-sm text-black/45">
              Products will be added to this collection soon.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  </section>
</main>


);
};

export default CollectionPage;

const CollectionSkeleton = () => {
return ( <main className="min-h-screen animate-pulse bg-[#f8f7f4]"> <div className="h-[400px] bg-black/10 md:h-[520px]" />


  <div className="container mx-auto px-4 py-14 md:px-6 md:py-20">
    <div className="mb-10 space-y-3">
      <div className="h-3 w-28 rounded-full bg-black/10" />
      <div className="h-9 w-64 rounded-full bg-black/10" />
    </div>

    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-2xl bg-white"
        >
          <div className="aspect-[5/6] bg-black/[0.08]" />

          <div className="space-y-3 p-4">
            <div className="h-2.5 w-20 rounded-full bg-black/10" />
            <div className="h-4 w-3/4 rounded-full bg-black/10" />
            <div className="h-4 w-24 rounded-full bg-black/[0.07]" />
            <div className="h-9 w-full rounded-xl bg-black/[0.08]" />
          </div>
        </div>
      ))}
    </div>
  </div>
</main>


);
};
