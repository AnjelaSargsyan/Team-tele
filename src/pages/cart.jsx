// src/pages/Cart.jsx
import React from "react";
import { useLocation } from "react-router-dom";

export default function Cart() {
  const location = useLocation();
  const { cart } = location.state || { cart: [] };

  return (
    <div className="w-full min-h-screen bg-[#01415f] text-white p-10">
      <h1 className="text-3xl font-bold mb-6">🛒 Զամբյուղ</h1>
      {cart.length === 0 ? (
        <p>Զամբյուղը դատարկ է</p>
      ) : (
        <ul className="list-disc list-inside">
          {cart.map((item, idx) => (
            <li key={idx}>{item.name} — {item.price}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
