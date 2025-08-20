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
        "Ticketid": [
          // {
          //   "quantity": 1,
          //   "_id": "68944cdf02145fd86b8da3ca",
          //   "amount": 10
          // },
          {
            "quantity": 1,
            "_id": "68944cf202145fd86b8da3d2",
            "amount": 15
          }
        ],
        "index": 0,
        "bookeddate": "2025-08-07T06:47:10.849+00:00",
        "Eventid": "68944c4e02145fd86b8da317",
        "paid_via": "Razorpay"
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
