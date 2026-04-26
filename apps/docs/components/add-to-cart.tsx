"use client";
import React from "react";
import { incrementCart } from "@repo/ui/cartStore";

export default function AddToCart() {
  return (
    <div className="mb-6">
      <button
        onClick={() => incrementCart(1)}
        className="blog-bg-indigo-600 blog-text-white blog-px-3 blog-py-2 blog-rounded"
      >
        Add item to cart
      </button>
    </div>
  );
}
