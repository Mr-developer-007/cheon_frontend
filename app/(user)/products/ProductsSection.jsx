"use client";

import React, { useCallback, useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import ProductCard from "@/components/ProductCart"; // Adjust path if needed
import { base_url } from "@/components/utlis"; // Adjust path if needed
import FilterSection from "./FilterSection";
import { CiFilter } from "react-icons/ci";

// We separate the actual logic into an inner component so we can wrap it in Suspense
  const ProductsSection = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 16,
    totalProducts: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  // Extract params
  const type = searchParams.get("type") || "";
  const cat = searchParams.get("cat") || "";
  const page = searchParams.get("page") || "1";
  const sort = searchParams.get("sort") || "";
  const search = searchParams.get("search") || "";

  // Build Query
  const buildQuery = useCallback(() => {
    const params = new URLSearchParams();
    if (type) params.set("type", type);
    if (cat) params.set("cat", cat);
    if (page) params.set("page", page);
    if (sort) params.set("sort", sort);
    if (search) params.set("search", search);
    return params.toString();
  }, [type, cat, page, sort, search]);

  // Fetch Products
  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const query = buildQuery();
      const response = await fetch(`${base_url}/all/products?${query}`, {
        method: "GET",
        cache: "no-store",
      });

      if (!response.ok) throw new Error("Failed to fetch products");

      const data = await response.json();
      setProducts(data?.products || []);
      setPagination(
        data?.pagination || {
          page: 1,
          limit: 16,
          totalProducts: 0,
          totalPages: 0,
          hasNextPage: false,
          hasPreviousPage: false,
        }
      );
    } catch (err) {
      console.error("Product fetch error:", err);
      setProducts([]);
      setError("Unable to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [buildQuery]);

  // Fetch when URL changes
  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  // Change Page
  const changePage = (newPage) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    router.push(`${pathname}?${params.toString()}`);
    
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle Sort Change
  const handleSort = (value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    params.set("page", "1"); // Reset to page 1 on sort change
    router.push(`${pathname}?${params.toString()}`);
  };

  // Clear Filters
  const clearFilters = () => {
    router.push(pathname); // Removes all query strings, effectively resetting
  };

  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Top Bar */}
        <div className="mb-8 flex gap-5 border-b border-neutral-200 pb-6 items-center justify-between">
          <button 
            onClick={() => setShowFilter(true)}
            className="flex items-center gap-2 hover:text-neutral-600 transition"
          >
            <CiFilter className="text-3xl font-bold" />
            <span className="font-medium hidden sm:block">Filters</span>
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="whitespace-nowrap text-sm text-neutral-500">
              Sort by
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => handleSort(e.target.value)}
              className="border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-700 outline-none transition focus:border-neutral-900"
            >
              <option value="">Default</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="name-asc">Name: A-Z</option>
              <option value="name-desc">Name: Z-A</option>
            </select>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-6 border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600 rounded-md">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[3/4] rounded-lg bg-neutral-200" />
                <div className="mt-4 h-4 w-3/4 rounded bg-neutral-200" />
                <div className="mt-2 h-4 w-1/2 rounded bg-neutral-200" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          
          /* Empty State */
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm text-neutral-500 text-2xl">
              🛍
            </div>
            <h2 className="mt-5 text-xl font-semibold text-neutral-900">
              No products found
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-neutral-500">
              We couldn&apos;t find any products matching your current filters. 
              Try changing your search or removing some filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 rounded-md"
            >
              Clear All Filters
            </button>
          </div>

        ) : (
          <div className="relative">
            {/* Filter Drawer / Overlay */}
            <div 
              className={`fixed top-0 z-50 h-screen w-full flex transition-all duration-300 ${
                showFilter ? "left-0" : "-left-full"
              }`}
            >
              <div className="w-80 h-full bg-white shadow-xl overflow-y-auto">
                <FilterSection setShowFilter={setShowFilter} />
              </div>
              <div 
                className="bg-black/50 flex-1 cursor-pointer backdrop-blur-sm" 
                onClick={() => setShowFilter(false)}
                aria-label="Close filters"
              />
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Pagination Controls */}
            {pagination.totalPages > 1 && (
              <div className="mt-14 flex items-center justify-center gap-2">
                <button
                  disabled={!pagination.hasPreviousPage}
                  onClick={() => changePage(pagination.page - 1)}
                  className="border border-neutral-200 px-4 py-2.5 text-sm transition hover:border-neutral-900 disabled:cursor-not-allowed disabled:opacity-30 rounded-md"
                >
                  Previous
                </button>

                <div className="hidden items-center gap-2 sm:flex">
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                    .filter((pageNumber) => {
                      const current = pagination.page;
                      return (
                        pageNumber === 1 ||
                        pageNumber === pagination.totalPages ||
                        Math.abs(pageNumber - current) <= 1
                      );
                    })
                    .map((pageNumber, index, arr) => {
                      const previousPage = arr[index - 1];
                      const showDots = previousPage && pageNumber - previousPage > 1;

                      return (
                        <React.Fragment key={pageNumber}>
                          {showDots && <span className="px-1 text-neutral-400">...</span>}
                          <button
                            onClick={() => changePage(pageNumber)}
                            className={`flex h-10 w-10 items-center justify-center text-sm transition rounded-md ${
                              pagination.page === pageNumber
                                ? "bg-neutral-900 text-white"
                                : "border border-neutral-200 text-neutral-700 hover:border-neutral-900"
                            }`}
                          >
                            {pageNumber}
                          </button>
                        </React.Fragment>
                      );
                    })}
                </div>

                <span className="px-3 text-sm text-neutral-500 sm:hidden">
                  {pagination.page} / {pagination.totalPages}
                </span>

                <button
                  disabled={!pagination.hasNextPage}
                  onClick={() => changePage(pagination.page + 1)}
                  className="border border-neutral-200 px-4 py-2.5 text-sm transition hover:border-neutral-900 disabled:cursor-not-allowed disabled:opacity-30 rounded-md"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection

