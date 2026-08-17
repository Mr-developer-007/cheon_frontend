"use client";

import React, { useEffect, useState } from "react";
import { FiSearch, FiX, FiLoader, FiArrowRight } from "react-icons/fi";
import { base_url } from "./utlis";
import { toast } from "react-toastify";
import Link from "next/link";

const SearchInput = ({ closeInput }) => {
  const [search, setSearch] = useState("");
  const [allSearch, setAllSearch] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const keyword = search.trim();

    // Empty search
    if (!keyword) {
      setAllSearch([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    // Debounce
    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${base_url}/all/search/${encodeURIComponent(keyword)}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Search request failed");
        }

        const data = await response.json();

        if (data.success) {
          setAllSearch(data.data || []);
        } else {
          setAllSearch([]);
        }
      } catch (error) {
        // Ignore cancelled requests
        if (error.name === "AbortError") return;

        console.error(error);

        setAllSearch([]);

        toast.error(
          error?.message || "Something went wrong while searching"
        );
      } finally {
        setLoading(false);
      }
    }, 450);

    // Cleanup previous request/timer
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  const clearSearch = () => {
    setSearch("");
    setAllSearch([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-black/30 backdrop-blur-md">
      <div className="absolute top-20 w-[calc(100%-24px)] max-w-xl">

        {/* Search Box */}
        <div className="relative h-12 w-full">

          {/* Search Icon */}
          <FiSearch
            className="
              pointer-events-none
              absolute
              left-4
              top-1/2
              z-10
              -translate-y-1/2
              text-xl
              text-black/50
              dark:text-white/50
            "
          />

          {/* Input */}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            autoFocus
            autoComplete="off"
            className="
              h-full
              w-full
              rounded-full
              border
              border-black/10
              bg-white
              pl-12
              pr-24
              text-sm
              text-black
              shadow-lg
              outline-none
              transition
              focus:border-black
              dark:border-white/10
              dark:bg-neutral-900
              dark:text-white
              dark:focus:border-white
            "
          />

          {/* Right Actions */}
          <div
            className="
              absolute
              right-1
              top-1/2
              flex
              -translate-y-1/2
              items-center
              gap-1
            "
          >
            {/* Loading */}
            {loading && (
              <FiLoader
                className="
                  mr-1
                  animate-spin
                  text-lg
                  text-black/50
                  dark:text-white/50
                "
              />
            )}

            {/* Clear */}
            {search && !loading && (
              <button
                type="button"
                onClick={clearSearch}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  text-black/50
                  transition
                  hover:bg-black/5
                  hover:text-black
                  dark:text-white/50
                  dark:hover:bg-white/10
                  dark:hover:text-white
                "
              >
                <FiX />
              </button>
            )}

            {/* Search */}
            <button
              type="button"
              aria-label="Search"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-black
                text-white
                transition
                hover:scale-95
                dark:bg-white
                dark:text-black
              "
            >
              <FiSearch />
            </button>
          </div>
        </div>

        {/* Results */}
        {search.trim() && (
          <div
            className="
              mt-3
              max-h-[70vh]
              overflow-y-auto
              rounded-2xl
              border
              border-black/10
              bg-white
              p-2
              shadow-2xl
              dark:border-white/10
              dark:bg-neutral-900
            "
          >
            {/* Loading */}
            {loading && (
              <div className="flex justify-center py-8">
                <FiLoader className="animate-spin text-2xl" />
              </div>
            )}

            {/* Products */}
            {!loading && allSearch.length > 0 && (
              <div className="space-y-1">
                {allSearch.map((product) => (
                  <Link
                   onClick={closeInput}
                  href={`/product/${product.slug}`}
                    key={product._id}
                    className="
                      group
                      flex
                      cursor-pointer
                      items-center
                      gap-3
                      rounded-xl
                      p-2
                      transition
                      hover:bg-black/5
                      dark:hover:bg-white/5
                    "
                  >
                    {/* Image */}
                    <div
                      className="
                        h-16
                        w-16
                        shrink-0
                        overflow-hidden
                        rounded-lg
                        bg-gray-100
                        dark:bg-neutral-800
                      "
                    >
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="
                          h-full
                          w-full
                          object-cover
                          transition
                          duration-300
                          group-hover:scale-105
                        "
                      />
                    </div>

                    {/* Info */}
                    <div className="min-w-0 flex-1">
                      <h3
                        className="
                          truncate
                          text-sm
                          font-medium
                          text-black
                          dark:text-white
                        "
                      >
                        {product.title}
                      </h3>

                      {product.shortDescription && (
                        <p
                          className="
                            mt-1
                            line-clamp-1
                            text-xs
                            text-black/50
                            dark:text-white/50
                          "
                        >
                          {product.shortDescription}
                        </p>
                      )}
                    </div>

                    {/* Arrow */}
                    <FiArrowRight
                      className="
                        mr-2
                        text-black/30
                        transition
                        group-hover:translate-x-1
                        group-hover:text-black
                        dark:text-white/30
                        dark:group-hover:text-white
                      "
                    />
                  </Link>
                ))}
              </div>
            )}

            {/* No Results */}
            {!loading &&
              search.trim() &&
              allSearch.length === 0 && (
                <div className="py-10 text-center">
                  <FiSearch className="mx-auto mb-3 text-3xl text-black/20 dark:text-white/20" />

                  <p className="text-sm font-medium text-black dark:text-white">
                    No products found
                  </p>

                  <p className="mt-1 text-xs text-black/50 dark:text-white/50">
                    Try another search keyword.
                  </p>
                </div>
              )}
          </div>
        )}

      
        <button
          type="button"
          onClick={closeInput}
          className="
            absolute
            -top-5
            right-0
           md:-right-14
            md:top-0
            flex
            md:h-12
            md:w-12
            items-center
            justify-center
            rounded-full
            bg-white
            text-black
            shadow-lg
            transition
            hover:scale-95
            dark:bg-neutral-900
            dark:text-white
          "
        >
          <FiX className="text-xl" />
        </button>
      </div>
    </div>
  );
};

export default SearchInput;