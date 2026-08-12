
"use client";

import { admin_url } from "@/components/utlis";
import React, { useCallback, useEffect, useState } from "react";
import {
  FiCheck,
  FiFilm,
  FiLoader,
  FiPlus,
  FiRefreshCw,
  FiTrash2,
  FiX,
} from "react-icons/fi";

import CreateVideo from "./Createvideo";
import { toast } from "react-toastify";

const VideoPage = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showCreateModal, setShowCreateModal] =
    useState(false);

  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [deleteVideoData, setDeleteVideoData] =
    useState(null);

  const fetchVideos = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${admin_url}/video/get`,
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "Unable to fetch videos"
        );
      }

      setVideos(
        Array.isArray(data?.videos) ? data.videos : []
      );
    } catch (fetchError) {
      console.error("Fetch video error:", fetchError);

      setVideos([]);
      setError(
        fetchError?.message ||
          "Something went wrong while loading videos"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  const handleStatusChange = async (video) => {
    if (!video?._id || updatingId) return;

    const previousStatus = video.status;
    const newStatus = !previousStatus;

    try {
      setUpdatingId(video._id);

      /*
       * Optimistic update:
       * UI changes immediately.
       */
      setVideos((current) =>
        current.map((item) =>
          item._id === video._id
            ? {
                ...item,
                status: newStatus,
              }
            : item
        )
      );

      const response = await fetch(
        `${admin_url}/video/status/${video._id}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message ||
            "Unable to update video status"
        );
      }

      toast.success(
        newStatus
          ? "Video activated successfully"
          : "Video deactivated successfully"
      );

      if (data?.video) {
        setVideos((current) =>
          current.map((item) =>
            item._id === video._id
              ? {
                  ...item,
                  ...data.video,
                }
              : item
          )
        );
      }
    } catch (statusError) {
      console.error(
        "Update video status error:",
        statusError
      );

      /*
       * Restore previous state if API fails.
       */
      setVideos((current) =>
        current.map((item) =>
          item._id === video._id
            ? {
                ...item,
                status: previousStatus,
              }
            : item
        )
      );

      toast.error(
        statusError?.message ||
          "Unable to update video status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteVideo = async () => {
    if (!deleteVideoData?._id || deletingId) return;

    try {
      setDeletingId(deleteVideoData._id);

      const response = await fetch(
        `${admin_url}/video/delete/${deleteVideoData._id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "Unable to delete video"
        );
      }

      setVideos((current) =>
        current.filter(
          (video) =>
            video._id !== deleteVideoData._id
        )
      );

      toast.success(
        data?.message || "Video deleted successfully"
      );

      setDeleteVideoData(null);
    } catch (deleteError) {
      console.error(
        "Delete video error:",
        deleteError
      );

      toast.error(
        deleteError?.message ||
          "Something went wrong while deleting video"
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleVideoCreated = async () => {
    setShowCreateModal(false);
    await fetchVideos();
  };

  return (
    <main className="min-h-screen bg-[#f5f5f4] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-[1500px]">
        {/* Header */}
        <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-zinc-950 text-white">
                <FiFilm size={17} />
              </span>

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
                Product media
              </p>
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Product Videos
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
              Upload, manage and control the visibility
              of product videos.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchVideos}
              disabled={loading}
              className="grid h-12 w-12 place-items-center rounded-full border border-black/10 bg-white text-zinc-700 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Refresh videos"
            >
              <FiRefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
            </button>

            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:bg-zinc-800"
            >
              <FiPlus size={18} />
              Add video
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard
            label="Total videos"
            value={videos.length}
          />

          <StatCard
            label="Active videos"
            value={
              videos.filter((video) => video.status)
                .length
            }
            active
          />

          <StatCard
            label="Inactive videos"
            value={
              videos.filter((video) => !video.status)
                .length
            }
            className="col-span-2 sm:col-span-1"
          />
        </div>

        {/* Content */}
        <div className="overflow-hidden rounded-[24px] border border-black/[0.06] bg-white shadow-[0_20px_70px_rgba(0,0,0,0.05)]">
          {loading ? (
            <TableSkeleton />
          ) : error ? (
            <ErrorState
              message={error}
              onRetry={fetchVideos}
            />
          ) : videos.length === 0 ? (
            <EmptyState
              onCreate={() =>
                setShowCreateModal(true)
              }
            />
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[1000px] border-collapse">
                  <thead>
                    <tr className="border-b border-black/[0.06] bg-[#fafafa]">
                      <TableHeading>Video</TableHeading>
                      <TableHeading>Product</TableHeading>
                      <TableHeading>Status</TableHeading>
                      <TableHeading>Created</TableHeading>

                      <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {videos.map((video) => (
                      <tr
                        key={video._id}
                        className="border-b border-black/[0.055] transition last:border-none hover:bg-[#fafafa]"
                      >
                        <td className="px-6 py-5">
                          <div className="h-24 w-40 overflow-hidden rounded-xl bg-zinc-950">
                            <video
                              src={video.video}
                              controls
                              muted
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <ProductDetails
                            product={video.product}
                          />
                        </td>

                        <td className="px-6 py-5">
                          <StatusToggle
                            checked={Boolean(
                              video.status
                            )}
                            loading={
                              updatingId === video._id
                            }
                            onChange={() =>
                              handleStatusChange(video)
                            }
                          />
                        </td>

                        <td className="px-6 py-5">
                          <p className="text-sm font-medium text-zinc-700">
                            {formatDate(
                              video.createdAt
                            )}
                          </p>

                          <p className="mt-1 text-xs text-zinc-400">
                            {formatTime(
                              video.createdAt
                            )}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteVideoData(video)
                              }
                              className="grid h-10 w-10 place-items-center rounded-full border border-red-100 bg-red-50 text-red-500 transition hover:border-red-500 hover:bg-red-500 hover:text-white"
                              aria-label="Delete video"
                            >
                              <FiTrash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="grid gap-4 p-4 sm:grid-cols-2 lg:hidden">
                {videos.map((video) => (
                  <article
                    key={video._id}
                    className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white"
                  >
                    <div className="aspect-video bg-zinc-950">
                      <video
                        src={video.video}
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="p-4">
                      <ProductDetails
                        product={video.product}
                      />

                      <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-4">
                        <StatusToggle
                          checked={Boolean(video.status)}
                          loading={
                            updatingId === video._id
                          }
                          onChange={() =>
                            handleStatusChange(video)
                          }
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setDeleteVideoData(video)
                          }
                          className="grid h-10 w-10 place-items-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white"
                          aria-label="Delete video"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>

                      <p className="mt-4 text-[11px] text-zinc-400">
                        Added{" "}
                        {formatDate(video.createdAt)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Create modal */}
      {showCreateModal && (
        <CreateVideo
          closeWindow={() =>
            setShowCreateModal(false)
          }
          onCreated={handleVideoCreated}
        />
      )}

      {/* Delete confirmation */}
      {deleteVideoData && (
        <DeleteConfirmation
          video={deleteVideoData}
          loading={
            deletingId === deleteVideoData._id
          }
          onCancel={() =>
            !deletingId &&
            setDeleteVideoData(null)
          }
          onConfirm={handleDeleteVideo}
        />
      )}
    </main>
  );
};

export default VideoPage;

const TableHeading = ({ children }) => {
  return (
    <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400">
      {children}
    </th>
  );
};

const ProductDetails = ({ product }) => {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="h-14 w-12 shrink-0 overflow-hidden rounded-xl bg-zinc-100">
        {product?.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product?.title || "Product"}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-zinc-400">
            <FiFilm size={17} />
          </div>
        )}
      </div>

      <div className="min-w-0">
        <p className="max-w-[230px] truncate text-sm font-semibold capitalize text-zinc-900">
          {product?.title || "Deleted product"}
        </p>

        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-zinc-400">
          Product video
        </p>
      </div>
    </div>
  );
};

const StatusToggle = ({
  checked,
  loading,
  onChange,
}) => {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={loading}
        onClick={onChange}
        className={`relative h-7 w-12 rounded-full transition-colors duration-300 ${
          checked
            ? "bg-emerald-500"
            : "bg-zinc-200"
        } ${
          loading
            ? "cursor-wait opacity-60"
            : "cursor-pointer"
        }`}
      >
        <span
          className={`absolute top-1 grid h-5 w-5 place-items-center rounded-full bg-white shadow-sm transition-transform duration-300 ${
            checked
              ? "translate-x-6"
              : "translate-x-1"
          }`}
        >
          {loading && (
            <FiLoader
              size={10}
              className="animate-spin text-zinc-500"
            />
          )}
        </span>
      </button>

      <span
        className={`text-xs font-semibold ${
          checked
            ? "text-emerald-600"
            : "text-zinc-400"
        }`}
      >
        {checked ? "Active" : "Inactive"}
      </span>
    </div>
  );
};

const StatCard = ({
  label,
  value,
  active = false,
  className = "",
}) => {
  return (
    <div
      className={`rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:p-5 ${className}`}
    >
      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-400 sm:text-[10px]">
        {label}
      </p>

      <p
        className={`mt-2 text-2xl font-semibold sm:text-3xl ${
          active
            ? "text-emerald-600"
            : "text-zinc-950"
        }`}
      >
        {value}
      </p>
    </div>
  );
};

const DeleteConfirmation = ({
  video,
  loading,
  onCancel,
  onConfirm,
}) => {
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[26px] bg-white p-6 shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-red-50 text-red-500">
            <FiTrash2 size={20} />
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="grid h-9 w-9 place-items-center rounded-full bg-zinc-100 text-zinc-500 transition hover:bg-zinc-950 hover:text-white disabled:opacity-40"
          >
            <FiX size={17} />
          </button>
        </div>

        <h2 className="mt-5 text-2xl font-semibold text-zinc-950">
          Delete video?
        </h2>

        <p className="mt-2 text-sm leading-6 text-zinc-500">
          This will permanently delete the video for{" "}
          <span className="font-semibold capitalize text-zinc-900">
            {video?.product?.title || "this product"}
          </span>
          .
        </p>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="h-11 rounded-full border border-black/10 px-5 text-xs font-bold uppercase tracking-[0.13em] text-zinc-600 transition hover:border-zinc-950 disabled:opacity-40"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="flex h-11 items-center justify-center gap-2 rounded-full bg-red-500 px-6 text-xs font-bold uppercase tracking-[0.13em] text-white transition hover:bg-red-600 disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? (
              <>
                <FiLoader
                  size={15}
                  className="animate-spin"
                />
                Deleting
              </>
            ) : (
              <>
                <FiTrash2 size={15} />
                Delete video
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const EmptyState = ({ onCreate }) => {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center px-5 text-center">
      <div className="grid h-20 w-20 place-items-center rounded-full bg-zinc-100 text-zinc-400">
        <FiFilm size={30} />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-zinc-900">
        No product videos
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
        Upload a product video to show customers how
        your products look and move.
      </p>

      <button
        type="button"
        onClick={onCreate}
        className="mt-6 flex h-11 items-center gap-2 rounded-full bg-zinc-950 px-6 text-xs font-bold uppercase tracking-[0.14em] text-white"
      >
        <FiPlus size={16} />
        Add video
      </button>
    </div>
  );
};

const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center px-5 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-red-50 text-red-500">
        <FiX size={24} />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-zinc-900">
        Unable to load videos
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 flex h-11 items-center gap-2 rounded-full bg-zinc-950 px-6 text-xs font-bold uppercase tracking-[0.14em] text-white"
      >
        <FiRefreshCw size={15} />
        Try again
      </button>
    </div>
  );
};

const TableSkeleton = () => {
  return (
    <div className="animate-pulse p-5 sm:p-6">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-5 border-b border-black/[0.05] py-5 last:border-none"
        >
          <div className="h-20 w-32 shrink-0 rounded-xl bg-black/[0.06]" />

          <div className="flex flex-1 items-center gap-3">
            <div className="h-12 w-11 rounded-lg bg-black/[0.05]" />

            <div className="flex-1">
              <div className="h-4 w-40 rounded bg-black/[0.07]" />
              <div className="mt-2 h-3 w-24 rounded bg-black/[0.04]" />
            </div>
          </div>

          <div className="hidden h-7 w-20 rounded-full bg-black/[0.06] sm:block" />

          <div className="hidden h-4 w-24 rounded bg-black/[0.05] lg:block" />
        </div>
      ))}
    </div>
  );
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

const formatTime = (date) => {
  if (!date) return "";

  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}