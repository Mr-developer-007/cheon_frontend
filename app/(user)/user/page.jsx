"use client";

import React, { useEffect, useMemo, useState } from "react";
import { base_url } from "@/components/utlis";
import { useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiPackage,
  FiShoppingBag,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiMapPin,
  FiMail,
  FiPhone,
  FiCalendar,
  FiCreditCard,
  FiChevronDown,
  FiChevronUp,
  FiUser,
  FiRefreshCw,
} from "react-icons/fi";
import { useSelector } from "react-redux";

const Page = () => {
  const router = useRouter();

  const { isAuthenticated, userData } = useSelector(
    (state) => state.user
  );

  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openOrder, setOpenOrder] = useState(null);

  const fetchUser = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${base_url}/user/info`, {
        credentials: "include",
      });

      const data = await response.json();

      if (data.success) {
        setOrders(data.orders || []);
        setUser(data.user || userData || null);
      }
    } catch (error) {
      console.error("Failed to fetch user:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  /* --------------------------------
     Statistics
  -------------------------------- */

  const stats = useMemo(() => {
    const totalOrders = orders.length;

    const totalSpent = orders.reduce(
      (total, order) => total + Number(order.grandTotal || 0),
      0
    );

    const paidOrders = orders.filter(
      (order) => order.paymentStatus === "paid"
    ).length;

    const pendingOrders = orders.filter(
      (order) => order.paymentStatus === "pending"
    ).length;

    const deliveredOrders = orders.filter(
      (order) => order.orderStatus === "delivered"
    ).length;

    const cancelledOrders = orders.filter(
      (order) => order.orderStatus === "cancelled"
    ).length;

    return {
      totalOrders,
      totalSpent,
      paidOrders,
      pendingOrders,
      deliveredOrders,
      cancelledOrders,
    };
  }, [orders]);

  /* --------------------------------
     Helpers
  -------------------------------- */

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(price || 0);
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getOrderStatus = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return {
          icon: FiCheckCircle,
          className:
            "bg-green-500/10 text-green-600 ",
        };

      case "cancelled":
        return {
          icon: FiXCircle,
          className:
            "bg-red-500/10 text-red-600 ",
        };

      case "placed":
        return {
          icon: FiPackage,
          className:
            "bg-blue-500/10 text-blue-600 ",
        };

      case "shipped":
        return {
          icon: FiPackage,
          className:
            "bg-purple-500/10 text-purple-600 ",
        };

      default:
        return {
          icon: FiClock,
          className:
            "bg-yellow-500/10 text-yellow-600 ",
        };
    }
  };

  const getPaymentStatus = (status) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return "bg-green-500/10 text-green-600 ";

      case "failed":
        return "bg-red-500/10 text-red-600 ";

      default:
        return "bg-yellow-500/10 text-yellow-600 ";
    }
  };

  /* --------------------------------
     Loading
  -------------------------------- */

  if (loading) {
    return (
      <div
        className="
          min-h-screen
          bg-white
          p-4
          text-black
          
          
        "
      >
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="mb-6 h-8 w-48 rounded bg-black/10 " />

          <div className="mb-6 h-40 rounded-2xl bg-black/5 " />

          <div className="grid gap-4 md:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-28 rounded-2xl bg-black/5 "
              />
            ))}
          </div>

          <div className="mt-6 h-96 rounded-2xl bg-black/5 " />
        </div>
      </div>
    );
  }

  return (
    <div
      className="
        min-h-screen
        bg-white
        text-black
        
        
      "
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* =========================
            Header
        ========================== */}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.back()}
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                border
                border-black/10
                transition
                hover:bg-black/5
                
                
              "
            >
              <FiArrowLeft />
            </button>

            <div>
              <h1 className="text-xl font-semibold sm:text-2xl">
                User Details
              </h1>

              <p className="text-sm text-black/50 /50">
                Customer account and order history
              </p>
            </div>
          </div>

          <button
            onClick={fetchUser}
            className="
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-black/10
              px-4
              py-2.5
              text-sm
              font-medium
              transition
              hover:bg-black
              hover:text-white
              
              
              
            "
          >
            <FiRefreshCw />
            Refresh
          </button>
        </div>

        {/* =========================
            User Profile
        ========================== */}

        <div
          className="
            mb-6
            overflow-hidden
            rounded-2xl
            border
            border-black/10
            bg-white
            
            
          "
        >
          <div className="p-5 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

              {/* User */}
              <div className="flex items-center gap-4">
                <div
                  className="
                    flex
                    h-16
                    w-16
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-black
                    text-white
                    
                   
                  "
                >
                  {user?.name ? (
                    <span className="text-xl font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  ) : (
                    <FiUser className="text-xl" />
                  )}
                </div>

                <div>
                  <h2 className="text-lg font-semibold">
                    {user?.name || "Customer"}
                  </h2>

                  <p className="mt-1 flex items-center gap-2 text-sm text-black/50 /50">
                    <FiMail />
                    {user?.email || "-"}
                  </p>

                  <p className="mt-1 text-xs text-black/40 /40">
                    User ID: {user?._id || "-"}
                  </p>
                </div>
              </div>

              {/* Status */}
              <div>
                <span
                  className={`
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    ${
                      user?.isActive
                        ? "bg-green-500/10 text-green-600 "
                        : "bg-red-500/10 text-red-600 "
                    }
                  `}
                >
                  <span
                    className={`
                      h-1.5
                      w-1.5
                      rounded-full
                      ${
                        user?.isActive
                          ? "bg-green-500"
                          : "bg-red-500"
                      }
                    `}
                  />

                  {user?.isActive ? "Active Account" : "Inactive Account"}
                </span>
              </div>
            </div>

            {/* User Meta */}
            <div
              className="
                mt-6
                grid
                gap-4
                border-t
                border-black/10
                pt-5
                
                sm:grid-cols-2
              "
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-black/5 p-2.5 ">
                  <FiCalendar />
                </div>

                <div>
                  <p className="text-xs text-black/40 /40">
                    Joined
                  </p>

                  <p className="text-sm font-medium">
                    {formatDate(user?.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-black/5 p-2.5 ">
                  <FiRefreshCw />
                </div>

                <div>
                  <p className="text-xs text-black/40 /40">
                    Last Updated
                  </p>

                  <p className="text-sm font-medium">
                    {formatDate(user?.updatedAt)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            Statistics
        ========================== */}

        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            icon={FiShoppingBag}
            title="Total Orders"
            value={stats.totalOrders}
          />

          <StatCard
            icon={FiCreditCard}
            title="Total Spent"
            value={formatPrice(stats.totalSpent)}
          />

          <StatCard
            icon={FiCheckCircle}
            title="Paid Orders"
            value={stats.paidOrders}
          />

          <StatCard
            icon={FiClock}
            title="Pending Payment"
            value={stats.pendingOrders}
          />
        </div>

        {/* =========================
            Address
        ========================== */}

        {orders[0]?.address && (
          <div
            className="
              mb-6
              rounded-2xl
              border
              border-black/10
              bg-white
              p-5
              
              
            "
          >
            <div className="mb-4 flex items-center gap-2">
              <FiMapPin />
              <h2 className="font-semibold">Default Address</h2>
            </div>

            <div className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-xs text-black/40 /40">
                  Full Name
                </p>

                <p className="mt-1 font-medium">
                  {orders[0].address.fullname}
                </p>
              </div>

              <div>
                <p className="text-xs text-black/40 /40">
                  Phone
                </p>

                <p className="mt-1 flex items-center gap-2 font-medium">
                  <FiPhone />
                  {orders[0].address.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-black/40 /40">
                  Address Type
                </p>

                <p className="mt-1 font-medium">
                  {orders[0].address.addressType}
                </p>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <p className="text-xs text-black/40 /40">
                  Address
                </p>

                <p className="mt-1 font-medium">
                  {orders[0].address.address}
                  {orders[0].address.landmark
                    ? `, ${orders[0].address.landmark}`
                    : ""}
                  , {orders[0].address.city},{" "}
                  {orders[0].address.state} -{" "}
                  {orders[0].address.pincode},{" "}
                  {orders[0].address.country}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* =========================
            Orders
        ========================== */}

        <div
          className="
            overflow-hidden
            rounded-2xl
            border
            border-black/10
            bg-white
            
            
          "
        >
          <div
            className="
              flex
              flex-wrap
              items-center
              justify-between
              gap-3
              border-b
              border-black/10
              p-5
              
            "
          >
            <div>
              <h2 className="font-semibold">Order History</h2>

              <p className="mt-1 text-xs text-black/40 /40">
                {orders.length} total orders
              </p>
            </div>

            <div className="flex gap-2">
              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-600 ">
                {stats.deliveredOrders} Delivered
              </span>

              <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs text-red-600 ">
                {stats.cancelledOrders} Cancelled
              </span>
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="py-20 text-center">
              <FiPackage className="mx-auto mb-3 text-4xl text-black/20 /20" />

              <p className="font-medium">No orders found</p>

              <p className="mt-1 text-sm text-black/40 /40">
                This customer has not placed any orders yet.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-black/10 ">
              {orders.map((order) => {
                const status = getOrderStatus(order.orderStatus);
                const StatusIcon = status.icon;
                const isOpen = openOrder === order._id;

                return (
                  <div key={order._id}>

                    {/* Order Header */}
                    <button
                      type="button"
                      onClick={() =>
                        setOpenOrder(isOpen ? null : order._id)
                      }
                      className="
                        w-full
                        p-5
                        text-left
                        transition
                        hover:bg-black/[0.02]
                        /[0.02]
                      "
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                        {/* Order Info */}
                        <div className="flex min-w-0 items-start gap-4">
                          <div
                            className={`
                              flex
                              h-11
                              w-11
                              shrink-0
                              items-center
                              justify-center
                              rounded-xl
                              ${status.className}
                            `}
                          >
                            <StatusIcon />
                          </div>

                          <div className="min-w-0">
                            <p className="text-sm font-semibold">
                              #{order._id}
                            </p>

                            <p className="mt-1 flex items-center gap-2 text-xs text-black/40 /40">
                              <FiCalendar />
                              {formatDateTime(order.createdAt)}
                            </p>
                          </div>
                        </div>

                        {/* Order Data */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-5">

                          <div>
                            <p className="text-xs text-black/40 /40">
                              Items
                            </p>

                            <p className="mt-1 text-sm font-medium">
                              {order.items?.reduce(
                                (sum, item) =>
                                  sum + Number(item.quantity || 0),
                                0
                              )}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-black/40 /40">
                              Total
                            </p>

                            <p className="mt-1 text-sm font-semibold">
                              {formatPrice(order.grandTotal)}
                            </p>
                          </div>

                          <span
                            className={`
                              rounded-full
                              px-3
                              py-1.5
                              text-xs
                              font-medium
                              ${status.className}
                            `}
                          >
                            {order.orderStatus}
                          </span>

                          <span
                            className={`
                              rounded-full
                              px-3
                              py-1.5
                              text-xs
                              font-medium
                              ${getPaymentStatus(
                                order.paymentStatus
                              )}
                            `}
                          >
                            {order.paymentStatus}
                          </span>

                          {isOpen ? (
                            <FiChevronUp />
                          ) : (
                            <FiChevronDown />
                          )}
                        </div>
                      </div>
                    </button>

                    {/* Expanded Order */}
                    {isOpen && (
                      <div className="border-t border-black/10 bg-black/[0.02] p-5  ">

                        {/* Products */}
                        <div>
                          <h3 className="mb-3 text-sm font-semibold">
                            Products
                          </h3>

                          <div className="space-y-3">
                            {order.items?.map((item) => (
                              <div
                                key={item._id}
                                className="
                                  flex
                                  items-center
                                  gap-3
                                  rounded-xl
                                  border
                                  border-black/10
                                  bg-white
                                  p-3
                                  
                                  
                                "
                              >
                                {/* Product Image */}
                                <div
                                  className="
                                    h-16
                                    w-16
                                    shrink-0
                                    overflow-hidden
                                    rounded-lg
                                    bg-black/5
                                    
                                  "
                                >
                                  <img
                                    src={item.product?.thumbnail}
                                    alt={
                                      item.product?.title ||
                                      "Product"
                                    }
                                    className="h-full w-full object-cover"
                                  />
                                </div>

                                {/* Product */}
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-medium">
                                    {item.product?.title}
                                  </p>

                                  <p className="mt-1 text-xs text-black/40 /40">
                                    Qty: {item.quantity}
                                  </p>

                                  <p className="mt-1 text-xs text-black/40 /40">
                                    Variant: {item.variantId}
                                  </p>
                                </div>

                                {/* Price */}
                                <div className="text-right">
                                  <p className="text-sm font-semibold">
                                    {formatPrice(item.total)}
                                  </p>

                                  <p className="mt-1 text-xs text-black/40 /40">
                                    {formatPrice(item.price)} ×{" "}
                                    {item.quantity}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Order Details */}
                        <div className="mt-5 grid gap-5 lg:grid-cols-2">

                          {/* Address */}
                          <div>
                            <h3 className="mb-3 text-sm font-semibold">
                              Shipping Address
                            </h3>

                            <div className="rounded-xl border border-black/10 p-4 text-sm ">
                              <p className="font-medium">
                                {order.address?.fullname}
                              </p>

                              <p className="mt-2 text-black/60 /60">
                                {order.address?.address}
                              </p>

                              {order.address?.landmark && (
                                <p className="text-black/60 /60">
                                  {order.address.landmark}
                                </p>
                              )}

                              <p className="text-black/60 /60">
                                {order.address?.city},{" "}
                                {order.address?.state} -{" "}
                                {order.address?.pincode}
                              </p>

                              <p className="mt-2 flex items-center gap-2 text-black/60 /60">
                                <FiPhone />
                                {order.address?.phone}
                              </p>
                            </div>
                          </div>

                          {/* Payment */}
                          <div>
                            <h3 className="mb-3 text-sm font-semibold">
                              Payment Summary
                            </h3>

                            <div className="rounded-xl border border-black/10 p-4 ">
                              <div className="flex justify-between py-1.5 text-sm">
                                <span className="text-black/50 /50">
                                  Subtotal
                                </span>

                                <span>
                                  {formatPrice(order.subtotal)}
                                </span>
                              </div>

                              <div className="flex justify-between py-1.5 text-sm">
                                <span className="text-black/50 /50">
                                  Discount
                                </span>

                                <span className="text-green-600 ">
                                  - {formatPrice(order.discount)}
                                </span>
                              </div>

                              <div className="flex justify-between py-1.5 text-sm">
                                <span className="text-black/50 /50">
                                  Shipping
                                </span>

                                <span>
                                  {order.shippingCharge === 0
                                    ? "Free"
                                    : formatPrice(
                                        order.shippingCharge
                                      )}
                                </span>
                              </div>

                              <div className="my-2 border-t border-black/10 " />

                              <div className="flex justify-between py-1.5 font-semibold">
                                <span>Grand Total</span>

                                <span>
                                  {formatPrice(order.grandTotal)}
                                </span>
                              </div>

                              {order.couponCode && (
                                <div className="mt-3 flex justify-between text-xs">
                                  <span className="text-black/40 /40">
                                    Coupon
                                  </span>

                                  <span className="rounded bg-black/5 px-2 py-1 font-medium ">
                                    {order.couponCode}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Tracking */}
                        {(order.trackingId ||
                          order.transactionId ||
                          order.paymentId) && (
                          <div className="mt-5 grid gap-3 sm:grid-cols-3">
                            <InfoBox
                              label="Payment ID"
                              value={order.paymentId}
                            />

                            <InfoBox
                              label="Transaction ID"
                              value={
                                order.transactionId || "Not available"
                              }
                            />

                            <InfoBox
                              label="Tracking ID"
                              value={
                                order.trackingId || "Not assigned"
                              }
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* =================================
   Stat Card
================================= */

const StatCard = ({ icon: Icon, title, value }) => {
  return (
    <div
      className="
        rounded-2xl
        border
        border-black/10
        bg-white
        p-5
        
        
      "
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-black/40 /40">
            {title}
          </p>

          <p className="mt-2 text-xl font-semibold">
            {value}
          </p>
        </div>

        <div className="rounded-xl bg-black/5 p-3 ">
          <Icon />
        </div>
      </div>
    </div>
  );
};

/* =================================
   Info Box
================================= */

const InfoBox = ({ label, value }) => {
  return (
    <div
      className="
        rounded-xl
        border
        border-black/10
        p-4
        
      "
    >
      <p className="text-xs text-black/40 /40">
        {label}
      </p>

      <p className="mt-1 truncate text-xs font-medium">
        {value || "-"}
      </p>
    </div>
  );
};

export default Page;