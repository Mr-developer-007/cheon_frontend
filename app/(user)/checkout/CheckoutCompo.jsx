"use client"
import { base_url } from '@/components/utlis';
import React, { useEffect, useState } from 'react';
import { FiShoppingBag, FiShield, FiLock } from 'react-icons/fi';
import { toast } from 'react-toastify';

const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);
};

const CheckoutCompo = ({order,setOrder,handelCheckout,setCheckoutData}) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const [couponCode, setCouponCode] = useState("");
const [couponLoading, setCouponLoading] = useState(false);
const [couponMessage, setCouponMessage] = useState("");
const [couponError, setCouponError] = useState("");
const [appliedCoupon, setAppliedCoupon] = useState(null);
  const fetchCart = async () => {
    try {
      setLoading(true);
      setError("");

     const response = await fetch(`${base_url}/cart/get`, {
             credentials: "include",
           });
     
           const data = await response.json();
     
          

      if (!data.success) {
        throw new Error(data.message || "Failed to fetch cart");
      }
      // console.log(data.cartItems)
      
const items= data.cartItems.map((item)=>({product:item.product._id,variantId:item.variantId,
quantity:item.quantity,price:item.price,total:item.total

}))

const subtotal = data.grandTotal

setOrder(prev=>({...prev,subtotal,items,grandTotal:subtotal}))

      setCartItems(data.cartItems || []);
     
    } catch (error) {
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-black"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-red-500">
        <p>{error}</p>
      </div>
    );
  }




const handelCouponCode = async()=>{
  try {
    const amount = order.subtotal;
    const response = await fetch(`${base_url}/coupon/apply`,
      {
method:"POST",
 headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body :JSON.stringify({couponcode:couponCode,amount })
      }
    )
     
    const data = await response.json();
    if(data.success){
    setCheckoutData({    couponCode: couponCode.trim(),
        discount: data.pricing.discountAmount,
        grandTotal: data.pricing.payableAmount,})
           setCouponMessage(data.message);
                 setAppliedCoupon(data.coupon);

        toast.success(data.message)
      }else{

        toast.error(data.message)
      }
      console.log(data)
      
    } catch (error) {
         setAppliedCoupon(null);
          setCouponError(
      error.response?.data?.message || "Invalid coupon code."
    );
      toast.error(error?.response?.data?.message)
  }
}

const removeCoupon = () => {
  setAppliedCoupon(null);
  setCouponCode("");
  setCouponMessage("");
  setCouponError("");

  setCheckoutData({
 couponCode: "",
    discount: 0,
    totalPrice: order.subtotal,
  });
};





  return (
    <div className="  bg-white text-gray-900">
      
      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <FiShoppingBag className="mb-4 text-6xl text-gray-300" />
          <p className="text-lg text-gray-500 font-light">Your bag is currently empty.</p>
          <button className="mt-8 bg-black px-8 py-3 text-sm tracking-widest text-white uppercase transition-colors hover:bg-gray-800">
            Continue Shopping
          </button>
        </div>
      ) : (
       
          
          

          
          <section className="rounded-sm bg-gray-50 px-4 py-6 sm:p-6 lg:col-span-4 lg:p-8 border border-gray-100 sticky top-8">
            <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-4 mb-4">
              Order Summary
            </h2>

            {/* Compact Cart Items */}
            <ul role="list" className="divide-y divide-gray-200 mb-6">
              {cartItems.map((item) => (
                <li key={item._id} className="flex py-4">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="h-16 w-12 rounded-sm object-cover object-center border border-gray-200 flex-shrink-0"
                  />
                  <div className="ml-4 flex flex-1 flex-col justify-center">
                    <h3 className="text-xs font-medium text-gray-900 line-clamp-1">
                      {item.product.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Size: <span className="uppercase">{item.variant.attributes.value}</span> | Qty: {item.quantity}
                    </p>
                    <p className="mt-1 text-sm font-medium text-gray-900">₹{item.total}</p>
                  </div>
                </li>
              ))}
            </ul>

           



            <dl className="space-y-4 text-sm text-gray-600 border-t border-gray-200 pt-6">
              <div className="flex items-center justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium text-gray-900">₹{order.subtotal}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt>Shipping</dt>
                <dd className="font-medium text-gray-900">Free</dd>
              </div>

 <div className="border-t border-gray-200 pt-5">

  {!appliedCoupon ? (
    <>
      <div className="flex gap-2">
        <input
          type="text"
          value={couponCode}
          onChange={(e) => {
            setCouponCode(e.target.value.toUpperCase());
            setCouponError("");
          }}
          placeholder="Enter Coupon Code"
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm uppercase outline-none focus:border-green-600"
        />

        <button
          onClick={handelCouponCode}
          disabled={couponLoading}
          className="rounded-lg bg-green-600 px-5 text-white font-medium hover:bg-green-700 disabled:opacity-60"
        >
          {couponLoading ? "Applying..." : "Apply"}
        </button>
      </div>

      {/* {couponError && (
        <p className="mt-2 text-sm text-red-600">
          {couponError}
        </p>
      )} */}
    </>
  ) : (
    <div className="rounded-xl border border-green-200 bg-green-50 p-4">
      <div className="flex items-start justify-between">

        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-green-600 px-2 py-1 text-xs font-semibold text-white">
              {appliedCoupon.code}
            </span>

            <span className="text-green-700 font-semibold">
              Applied Successfully
            </span>
          </div>

          <p className="mt-2 text-sm text-gray-600">
            {appliedCoupon.description}
          </p>

          <div className="mt-2 text-sm">

            {appliedCoupon.discountType === "percentage" ? (
              <>
                <span className="font-semibold">
                  {appliedCoupon.discountValue}% OFF
                </span>

                <span className="text-gray-500 ml-2">
                  (Max ₹{appliedCoupon.maxDiscount})
                </span>
              </>
            ) : (
              <span className="font-semibold">
                ₹{appliedCoupon.discountValue} OFF
              </span>
            )}
          </div>
           <div className="mt-3 text-green-700 font-semibold">
            You saved {formatPrice(order.discount)}
          </div>
        </div>

        <button
          onClick={removeCoupon}
          className="text-red-500 text-sm font-medium hover:underline"
        >
          Remove
        </button>
      </div>
    </div>
  )}

</div>



              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <dt className="text-base font-medium text-gray-900">Total</dt>
                <dd className="text-xl font-medium text-gray-900">₹{order.grandTotal}</dd>
              </div>
            </dl>

            <div className="mt-8">
              <button
                // type="submit"
                onClick={handelCheckout}
                className="w-full flex items-center justify-center rounded-sm bg-black px-4 py-4 text-sm font-medium tracking-widest text-white uppercase shadow-sm hover:bg-gray-800 transition-all"
              >
                <FiLock className="mr-2 h-4 w-4" />
                Place Order
              </button>
            </div>
            
            <div className="mt-4 flex items-center justify-center text-xs text-gray-500">
              <FiShield className="mr-1.5 h-4 w-4" />
              Secure encrypted payments
            </div>
          </section>
          
    
      )}
    </div>
  );
};

export default CheckoutCompo;