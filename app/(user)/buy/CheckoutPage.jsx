"use client"
import React, { useState } from 'react'

// import CheckoutCompo from './CheckoutCompo'
import { base_url } from '@/components/utlis'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { cartdeleteAll } from '@/components/Store/userSlice'
import AddressCompo from '../checkout/AddressCompo'
import CheckOutCompoBuy from './CheckOutCompoBuy'

const CheckoutPage = () => {
const router = useRouter()
const dispatch = useDispatch()

const [order,setOrder]=useState({
  address:null,items:[],subtotal:0,discount:0,shippingCharge:0,grandTotal:0,couponCode:""
})
const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }

    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );

    if (existingScript) {
      existingScript.onload = () => resolve(Boolean(window.Razorpay));
      existingScript.onerror = () => resolve(false);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => {
      resolve(Boolean(window.Razorpay));
    };

    script.onerror = () => {
      resolve(false);
    };

    document.body.appendChild(script);
  });
};



const handelCheckout= async()=>{
 try {
  const scriptLoaded = await loadRazorpay();


if (!scriptLoaded || !window.Razorpay) {
      toast.error("Razorpay SDK failed to load");
      return;
    }

    const response = await fetch(
      `${base_url}/order/create-order`,{
        method:"POST",
        headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(order),
      });
      const data = await response.json();
      console.log(data)
  if (!data.success) {
      toast.error(data.message || "Failed to create payment order");
      return;
    }
    if (!data.key) {
      toast.error("Razorpay key missing");
      console.log("Missing key:", data);
      return;
    }

    if (!data.order?.id) {
      toast.error("Razorpay order id missing");
      console.log("Missing order id:", data);
      return;
    }

    if (!data.order?.amount) {
      toast.error("Razorpay amount missing");
      console.log("Missing amount:", data);
      return;
    } 

       const options = {
      key: data.key,
      amount: data.order.amount,
      currency: data.order.currency || "INR",
      name: "Cheon",
      description: "Order Payment",
      order_id: data.order.id,

      prefill: {
        name: data.fulladdress.fullname,
        email: data.customerEmail,
        contact: data.fulladdress.phone,
      },

      theme: {
        color: "#111827",
      },

      handler: async function (response) {
        try {
          

const verifyResponse = await fetch(`${base_url}/order/verify-order`,{
   method:"POST",
        headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
              orderId: data.orderId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              ordertype:"cart"
            },),
})

const verifyData = await verifyResponse.json()

          if (verifyData.success) {
            toast.success("Payment successful");

            dispatch(cartdeleteAll());
            router.push(`/account`);
          } else {
            toast.error(
              verifyData.message || "Payment verification failed"
            );
          }
        } catch (error) {
          console.error("Payment verify error:", error);

          toast.error(
            error.response?.data?.message || "Payment verification failed"
          );
        }
      },

      modal: {
        ondismiss: function () {
          console.log("Razorpay popup closed");
          toast.info("Payment popup closed");
        },
      },
    };




    const razorpay = new window.Razorpay(options);

    razorpay.on("payment.failed", function (response) {

      toast.error(response.error?.description || "Payment failed");
    });
     razorpay.open();

 } catch (error) {
   toast.error(
      error.response?.data?.message ||
        error.message ||
        "Something went wrong"
    );
 }
}

  return (
    <div className='container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 pt-20 gap-10'>
<div className='  lg:col-span-2 '>
<AddressCompo addressWant={order.address}  selectAddress={(addressid)=>setOrder(prev=>({...prev,address:addressid}))} />

</div>

<div className='col-span-1'>

    {/* <CheckoutCompo  handelCheckout={handelCheckout}   setCheckoutData={(info)=>setOrder(prev=>({...prev,...info}))}  order={order} setOrder={setOrder} /> */}
<CheckOutCompoBuy   handelCheckout={handelCheckout}   setCheckoutData={(info)=>setOrder(prev=>({...prev,...info}))}  order={order} setOrder={setOrder} />
</div>




    </div>
  )
}

export default CheckoutPage
