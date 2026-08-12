"use client";

import { admin_url } from "@/components/utlis";
import React, { useEffect, useRef, useState } from "react";
import {
  FiCheck,
  FiFilm,
  FiLoader,
  FiSearch,
  FiTrash2,
  FiUploadCloud,
  FiX,
} from "react-icons/fi";
import { toast } from "react-toastify";


const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100 MB

const CreateVideo = ({ closeWindow }) => {
  const fileInputRef = useRef(null);

  const [search, setSearch] = useState("");
  const [allSearch, setAllSearch] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState("");

  const [isSearching, setIsSearching] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  /*
   * Search products
   */
  useEffect(() => {
    const normalizedSearch = search.trim();

    if (
      normalizedSearch.length < 3 ||
      selectedProduct?.title === normalizedSearch
    ) {
      setAllSearch([]);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setIsSearching(true);

        const response = await fetch(
          `${admin_url}/product/search/${encodeURIComponent(
            normalizedSearch
          )}`,
          {
            signal: controller.signal,
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok || !data?.success) {
          throw new Error(
            data?.message || "Unable to search products"
          );
        }

        setAllSearch(
          Array.isArray(data?.data) ? data.data : []
        );
      } catch (error) {
        if (error?.name !== "AbortError") {
          console.error("Product search error:", error);
          setAllSearch([]);
          toast.error(
            error?.message || "Product search failed"
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsSearching(false);
        }
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, selectedProduct]);

  /*
   * Create and remove video preview URL
   */
  useEffect(() => {
    if (!videoFile) {
      setVideoPreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(videoFile);
    setVideoPreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [videoFile]);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setSearch(product.title);
    setAllSearch([]);
  };

  const handleRemoveProduct = () => {
    setSelectedProduct(null);
    setSearch("");
    setAllSearch([]);
  };

  const handleVideoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      toast.error("Please select a valid video file");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_VIDEO_SIZE) {
      toast.error("Video size must be less than 100 MB");
      event.target.value = "";
      return;
    }

    setVideoFile(file);
  };

  const handleRemoveVideo = () => {
    setVideoFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedProduct?._id) {
      toast.error("Please select a product");
      return;
    }

    if (!videoFile) {
      toast.error("Please select a video");
      return;
    }

    try {
      setIsUploading(true);

      const formData = new FormData();

      // Must match videoUpload.single("video")
      formData.append("video", videoFile);

      // Must match req.body.productid
      formData.append(
        "productid",
        selectedProduct._id
      );

      const response = await fetch(
        `${admin_url}/video/create`,
        {
          method: "POST",
          body: formData,
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "Video upload failed"
        );
      }

      toast.success(
        data?.message || "Video uploaded successfully"
      );

      setSearch("");
      setAllSearch([]);
      setSelectedProduct(null);
      setVideoFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      closeWindow?.();
    } catch (error) {
      console.error("Create video error:", error);

      toast.error(
        error?.message ||
          "Something went wrong while uploading the video"
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-6 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/10 bg-white shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/[0.07] px-5 py-5 sm:px-7">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
              Product media
            </p>

            <h2 className="mt-1 text-2xl font-semibold text-zinc-900 sm:text-3xl">
              Add Product Video
            </h2>
          </div>

          <button
            type="button"
            onClick={closeWindow}
            disabled={isUploading}
            aria-label="Close modal"
            className="grid h-11 w-11 place-items-center rounded-full border border-black/10 text-zinc-600 transition hover:bg-zinc-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiX size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-h-[calc(100vh-120px)] overflow-y-auto p-5 sm:p-7"
        >
          {/* Product search */}
          <div>
            <label
              htmlFor="product-search"
              className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-zinc-700"
            >
              Select product
            </label>

            {!selectedProduct ? (
              <div className="relative">
                <FiSearch
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  id="product-search"
                  type="search"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search product by title..."
                  autoComplete="off"
                  className="h-14 w-full rounded-2xl border border-black/10 bg-[#f8f8f7] pl-12 pr-12 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white"
                />

                {isSearching && (
                  <FiLoader
                    size={18}
                    className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-zinc-500"
                  />
                )}

                {/* Search results */}
                {search.trim().length >= 3 && (
                  <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 max-h-72 overflow-y-auto rounded-2xl border border-black/10 bg-white p-2 shadow-[0_20px_60px_rgba(0,0,0,0.16)]">
                    {isSearching ? (
                      <div className="flex items-center justify-center gap-2 px-4 py-8 text-sm text-zinc-500">
                        <FiLoader className="animate-spin" />
                        Searching products...
                      </div>
                    ) : allSearch.length > 0 ? (
                      allSearch.map((item) => (
                        <button
                          key={item._id}
                          type="button"
                          onClick={() =>
                            handleSelectProduct(item)
                          }
                          className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-zinc-100"
                        >
                          <div className="h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-zinc-100">
                            {item.thumbnail ? (
                              <img
                                src={item.thumbnail}
                                alt={item.title}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="grid h-full w-full place-items-center">
                                <FiFilm className="text-zinc-400" />
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold capitalize text-zinc-900">
                              {item.title}
                            </p>

                            {item.category?.title && (
                              <p className="mt-1 truncate text-xs capitalize text-zinc-400">
                                {item.category.title}
                              </p>
                            )}
                          </div>

                          <span className="rounded-full bg-zinc-950 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-white">
                            Select
                          </span>
                        </button>
                      ))
                    ) : (
                      <p className="px-4 py-8 text-center text-sm text-zinc-400">
                        No products found
                      </p>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-3">
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                  {selectedProduct.thumbnail ? (
                    <img
                      src={selectedProduct.thumbnail}
                      alt={selectedProduct.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center">
                      <FiFilm className="text-zinc-400" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-emerald-700">
                    <FiCheck size={14} />

                    <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                      Product selected
                    </span>
                  </div>

                  <p className="mt-1 truncate text-sm font-semibold capitalize text-zinc-900 sm:text-base">
                    {selectedProduct.title}
                  </p>

                  {selectedProduct.category?.title && (
                    <p className="mt-1 truncate text-xs capitalize text-zinc-500">
                      {selectedProduct.category.title}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleRemoveProduct}
                  disabled={isUploading}
                  aria-label="Remove selected product"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-zinc-500 shadow-sm transition hover:bg-red-500 hover:text-white disabled:opacity-40"
                >
                  <FiX size={17} />
                </button>
              </div>
            )}
          </div>

          {/* Video upload */}
          <div className="mt-7">
            <label className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-zinc-700">
              Product video
            </label>

            {!videoFile ? (
              <label
                htmlFor="product-video"
                className="group flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-black/10 bg-[#f8f8f7] px-5 py-10 text-center transition hover:border-zinc-950 hover:bg-white"
              >
                <input
                  ref={fileInputRef}
                  id="product-video"
                  type="file"
                  accept="video/*"
                  onChange={handleVideoChange}
                  className="hidden"
                />

                <div className="grid h-16 w-16 place-items-center rounded-full bg-white text-zinc-900 shadow-sm transition group-hover:bg-zinc-950 group-hover:text-white">
                  <FiUploadCloud size={27} />
                </div>

                <p className="mt-5 text-base font-semibold text-zinc-900">
                  Click to upload product video
                </p>

                <p className="mt-2 max-w-sm text-xs leading-5 text-zinc-400">
                  Supported formats include MP4, WebM,
                  MOV and other browser-supported videos.
                  Maximum file size is 100 MB.
                </p>
              </label>
            ) : (
              <div className="overflow-hidden rounded-[24px] border border-black/10 bg-zinc-950">
                <div className="relative aspect-video w-full">
                  <video
                    src={videoPreview}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-col gap-3 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {videoFile.name}
                    </p>

                    <p className="mt-1 text-xs text-white/45">
                      {formatFileSize(videoFile.size)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleRemoveVideo}
                    disabled={isUploading}
                    className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-xs font-semibold text-white transition hover:border-red-500 hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FiTrash2 size={15} />
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-black/[0.07] pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={closeWindow}
              disabled={isUploading}
              className="h-12 rounded-full border border-black/10 px-6 text-xs font-bold uppercase tracking-[0.15em] text-zinc-600 transition hover:border-zinc-950 hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                isUploading ||
                !selectedProduct ||
                !videoFile
              }
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-zinc-950 px-7 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-[0_14px_30px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:translate-y-0 disabled:bg-zinc-300 disabled:shadow-none"
            >
              {isUploading ? (
                <>
                  <FiLoader
                    size={17}
                    className="animate-spin"
                  />
                  Uploading...
                </>
              ) : (
                <>
                  <FiUploadCloud size={17} />
                  Upload video
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateVideo;

const formatFileSize = (bytes) => {
  if (!bytes) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB"];
  const unitIndex = Math.floor(
    Math.log(bytes) / Math.log(1024)
  );

  const size = bytes / 1024 ** unitIndex;

  return `${size.toFixed(unitIndex === 0 ? 0 : 2)} ${
    units[unitIndex]
  }`;
};

