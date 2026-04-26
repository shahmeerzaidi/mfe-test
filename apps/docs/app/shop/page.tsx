"use client";
import AddToCart from "../../components/add-to-cart";

export default function ShopPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Shop</h1>
      <p className="mb-4">This is the shop zone (demo content).</p>
      <AddToCart />
    </main>
  );
}
