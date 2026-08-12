"use client";

import React from "react";
import { useSelector } from "react-redux";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FiFilter, FiCheck, FiRotateCcw } from "react-icons/fi";

// =====================================================
// REUSABLE SUB-COMPONENTS (Moved outside to prevent re-renders)
// =====================================================

const SectionTitle = ({ title, count }) => (
  <div className="mb-4 flex items-center justify-between">
    <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-neutral-900">
      {title}
    </h3>
    {count && <span className="text-[11px] text-neutral-400">{count}</span>}
  </div>
);

const OptionButton = ({ active, children, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`group flex w-full items-center justify-between rounded-md px-3.5 py-2.5 text-left text-[13px] transition-all duration-200 ${
      active
        ? "bg-neutral-900 text-white"
        : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
    }`}
  >
    <span className="truncate">{children}</span>
    <span
      className={`ml-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition ${
        active
          ? "bg-white text-neutral-900"
          : "text-transparent group-hover:text-neutral-300"
      }`}
    >
      <FiCheck size={12} strokeWidth={3} />
    </span>
  </button>
);

// =====================================================
// MAIN COMPONENT
// =====================================================

const FilterSection = ({ setShowFilter }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { categories = [], loading } = useSelector((state) => state.category);

  // Extract current filters from URL
  const currentType = searchParams.get("type") || "";
  const currentCategory = searchParams.get("cat") || "";
  const currentSort = searchParams.get("sort") || "";

  // Calculate active filters count
  const activeFilters = [
    currentType,
    currentCategory,
    currentSort && currentSort !== "newest" ? currentSort : "",
  ].filter(Boolean).length;

  // Update a specific filter
  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    // Reset pagination to page 1 on filter change
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);

    if (setShowFilter) setShowFilter(false);
  };

  // Clear all filters (except search)
  const clearFilters = () => {
    const params = new URLSearchParams();
    const search = searchParams.get("search");

    if (search) params.set("search", search);

    router.push(params.toString() ? `${pathname}?${params.toString()}` : pathname);

    if (setShowFilter) setShowFilter(false);
  };

  return (
    <aside className="w-full">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between border-b border-neutral-200 bg-white pb-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100">
            <FiFilter size={15} className="text-neutral-800" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-neutral-900">Filters</h2>
            <p className="mt-0.5 text-[11px] text-neutral-400">Refine your selection</p>
          </div>
        </div>

        {activeFilters > 0 && (
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-neutral-900 px-2 text-[10px] font-medium text-white">
            {activeFilters}
          </span>
        )}
      </div>

      {/* Filter Options */}
      <div className="space-y-7 bg-white">
        
        {/* Wear Type */}
        <section>
          <SectionTitle title="Wear Type" />
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "All", value: "" },
              { label: "Top Wear", value: "top-wear" },
              { label: "Bottom Wear", value: "bottom-wear" },
            ].map((type) => (
              <button
                key={type.label}
                type="button"
                onClick={() => updateFilter("type", type.value)}
                className={`rounded-md border px-3 py-3 text-center text-[12px] font-medium transition ${
                  currentType === type.value
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </section>

        <div className="h-px bg-neutral-100" />

        {/* Categories */}
        <section>
          <SectionTitle
            title="Categories"
            count={categories.length ? `${categories.length} available` : undefined}
          />
          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-10 animate-pulse rounded-md bg-neutral-100" />
              ))}
            </div>
          ) : categories?.length > 0 ? (
            <div className="max-h-[300px] space-y-1 overflow-y-auto pr-1 scrollbar-thin">
              <OptionButton active={!currentCategory} onClick={() => updateFilter("cat", "")}>
                All Categories
              </OptionButton>

              {categories.map((category) => {
                const slug = category.slug || category._id;
                const name = category.name || category.title || "Category";
                const active = currentCategory === slug;

                return (
                  <OptionButton key={slug} active={active} onClick={() => updateFilter("cat", slug)}>
                    {name}
                  </OptionButton>
                );
              })}
            </div>
          ) : (
            <div className="rounded-md border border-dashed border-neutral-200 px-4 py-6 text-center">
              <p className="text-xs text-neutral-400">No categories available</p>
            </div>
          )}
        </section>

        <div className="h-px bg-neutral-100" />

        {/* Sort By */}
        <section>
          <SectionTitle title="Sort By" />
          <div className="space-y-1">
            {[
              { value: "newest", label: "Newest" },
              { value: "oldest", label: "Oldest" },
              { value: "name-asc", label: "Name: A to Z" },
              { value: "name-desc", label: "Name: Z to A" },
            ].map((item) => {
              const active = currentSort === item.value || (!currentSort && item.value === "newest");

              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => updateFilter("sort", item.value)}
                  className={`group flex w-full items-center justify-between rounded-md px-3.5 py-2.5 text-[13px] transition ${
                    active
                      ? "bg-neutral-50 font-medium text-neutral-900"
                      : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition ${
                      active
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : "border-neutral-200 text-transparent group-hover:border-neutral-400"
                    }`}
                  >
                    <FiCheck size={11} strokeWidth={3} />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Clear Filters Action */}
        {activeFilters > 0 && (
          <div className="border-t border-neutral-100 pt-5">
            <button
              type="button"
              onClick={clearFilters}
              className="group flex w-full items-center justify-center gap-2 rounded-md border border-neutral-200 px-4 py-3 text-[12px] font-medium text-neutral-600 transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
            >
              <FiRotateCcw
                size={13}
                className="transition-transform duration-300 group-hover:-rotate-90"
              />
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default FilterSection;