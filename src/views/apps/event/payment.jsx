"use client";

import React from "react";

function Payment() {
  const token = sessionStorage.getItem("user_token");
  const startPayment = async () => {
    // 1. Create order from backend
    const order = await fetch("http://127.0.0.1:8000/user/event/payment", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
     
    "Eventid":"68a58149582c0f931193169b",
    "quantity":1,
    "Ticketid":"68a581b9582c0f931193176a",
    "bookeddate":"2025-08-21T07:59:26.000+00:00",
     "paid_via":"Razorpay"
    
    
      })
    }).then((res) => res.json());

    // 2. Load Razorpay script if not loaded
    if (!window.Razorpay) {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => openRazorpay(order);
      document.body.appendChild(script);
    } else {
      openRazorpay(order);
    }
  };

  // 3. Open Razorpay checkout
  const openRazorpay = (order) => {
    const options = {
      key: "rzp_test_jlRnA6xIiPtlwx", // from .env backend
      amount: order.amount,
      currency: order.currency,
      name: "My App",
      description: "Test Transaction",
      order_id: order.id, // very important
      handler: async (response) => {
        console.log("Razorpay Response:", response);

        // 4. Verify payment on backend
        const verify = await fetch("http://127.0.0.1:8000/user/event/verifyPayment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order_id: response?.razorpay_order_id, payment_id: response?.razorpay_payment_id, signature: response?.razorpay_signature })
        }).then((res) => res.json());

        alert(verify.message);
      },
      theme: { color: "#3399cc" }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div>
      <h1>Payment Test</h1>
      <button onClick={startPayment}>Pay </button>
    </div>
  );
}

export default Payment;
