"use client";

import { removeCart } from "@/components/Store/userSlice";
import { base_url } from "@/components/utlis";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  FiShoppingBag,
  FiTrash2,
  FiPlus,
  FiMinus,
  FiRefreshCcw,
  FiArrowRight,
} from "react-icons/fi";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const route=useRouter()
const dispact = useDispatch()

  const fetchCart = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${base_url}/cart/get`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch cart");
      }

      setCartItems(data.cartItems || []);
      setGrandTotal(data.grandTotal || 0);
    } catch (error) {
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);


const updateCartQuantity = async (id, type) => {
  try {
   

    const response = await fetch(`${base_url}/cart/${type}/${id}`, {
      method: "PATCH",
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      toast.error(data.message || "Failed to update cart");
      return;
    }

    toast.success(data.message || "Cart updated successfully");
if(data?.remove){
dispact(removeCart())
}
    await fetchCart();
  } catch (error) {
    toast.error(error.message || "Something went wrong");
  } finally {
    
  }
};

const handleDec = (id) => {
  updateCartQuantity(id, "dec");
};

const handleAcc = (id) => {
  updateCartQuantity(id, "inc");
};

const handelRemove= async(id)=>{
  try {
    const response = await fetch(`${base_url}/cart/delete/${id}`,{
      method:"DELETE",
      credentials:"include"
    })
    const data = await response.json();
  if(data.success){

toast.success(data.message);
 const filterCart= cartItems.filter((itm)=>itm._id !=id)
setCartItems(filterCart)
dispact(removeCart())

  }
  else{
    toast.error(data.message)
  }



  } catch (error) {
        toast.error(error.response.data.message)

  }
}


  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="h-8 w-44 animate-pulse rounded bg-zinc-200" />

          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-36 animate-pulse rounded-2xl bg-white shadow-sm"
                />
              ))}
            </div>

            <div className="h-72 animate-pulse rounded-2xl bg-white shadow-sm" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
          <FiRefreshCcw className="mx-auto text-4xl text-red-500" />
          <h2 className="mt-4 text-xl font-semibold text-zinc-900">
            Failed to load cart
          </h2>
          <p className="mt-2 text-sm text-zinc-500">{error}</p>

          <button
            onClick={fetchCart}
            className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100">
            <FiShoppingBag className="text-4xl text-zinc-500" />
          </div>

          <h2 className="mt-5 text-2xl font-semibold text-zinc-900">
            Your cart is empty
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Looks like you have not added anything to your cart yet.
          </p>

          <button  onClick={()=>route.push("/products")} className="mt-6 cursor-pointer  rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
              Shopping Cart
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              {cartItems.length} item{cartItems.length > 1 ? "s" : ""} in your cart
            </p>
          </div>

          <button
            onClick={fetchCart}
            className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-100"
          >
            <FiRefreshCcw />
            Refresh
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <section className="space-y-4">
            {cartItems.map((item) => {
              const product = item.product;
              const variant = item.variant;

              return (
                <div
                  key={item._id}
                  className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
                >
                  <div className="flex gap-4 p-4 sm:gap-6 sm:p-5">
                    <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-zinc-100 sm:h-36 sm:w-32">
                      <img
                        src={product?.thumbnail}
                        alt={product?.title || "Product image"}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-4">
                        <div>
                          <h2 className="line-clamp-2 text-base font-semibold text-zinc-950 sm:text-lg">
                            {product?.title}
                          </h2>

                          <div className="mt-2 flex flex-wrap gap-2 text-xs">
                            {product?.wearType && (
                              <span className="rounded-full bg-zinc-100 px-3 py-1 text-zinc-600">
                                {product.wearType}
                              </span>
                            )}

                            {product?.productfor && (
                              <span className="rounded-full bg-zinc-100 px-3 py-1 text-zinc-600">
                                {product.productfor}
                              </span>
                            )}

                            {variant?.attributes?.value && (
                              <span className="rounded-full bg-black px-3 py-1 text-white">
                                {variant.attributes.itemtype}:{" "}
                                {variant.attributes.value}
                              </span>
                            )}
                          </div>
                        </div>

                        <button onClick={()=>handelRemove(item._id)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-100">
                          <FiTrash2 />
                        </button>
                      </div>

                      <div className="mt-auto flex flex-col gap-4 pt-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                          <p className="text-sm text-zinc-500">
                            Price
                          </p>
                          <p className="text-lg font-bold text-zinc-950">
                            {formatPrice(item.price)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <div className="flex items-center rounded-full border border-zinc-200 bg-zinc-50 p-1">
                            <button onClick={()=>handleDec(item._id)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-700 shadow-sm transition hover:bg-zinc-100">
                              <FiMinus />
                            </button>

                            <span className="min-w-10 text-center text-sm font-semibold text-zinc-900">
                              {item.quantity}
                            </span>

                            <button  onClick={()=>handleAcc(item._id)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-700 shadow-sm transition hover:bg-zinc-100">
                              <FiPlus />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-sm text-zinc-500">
                              Total
                            </p>
                            <p className="text-lg font-bold text-zinc-950">
                              {formatPrice(item.total)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>

          <aside className="h-fit rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-zinc-950">
              Order Summary
            </h2>

            <div className="mt-5 space-y-4">
              <div className="flex justify-between text-sm text-zinc-600">
                <span>Subtotal</span>
                <span className="font-medium text-zinc-900">
                  {formatPrice(grandTotal)}
                </span>
              </div>

              <div className="flex justify-between text-sm text-zinc-600">
                <span>Shipping</span>
                <span className="font-medium text-green-600">
                  Free
                </span>
              </div>

              <div className="border-t border-zinc-200 pt-4">
                <div className="flex justify-between">
                  <span className="text-base font-semibold text-zinc-900">
                    Grand Total
                  </span>
                  <span className="text-xl font-bold text-zinc-950">
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>
            </div>

            <Link href={"/checkout"} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800">
              Proceed to Checkout
              <FiArrowRight />
            </Link>

            <button onClick={()=>route.push("/products")} className="mt-3 cursor-pointer w-full rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100">
              Continue Shopping
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CartPage;