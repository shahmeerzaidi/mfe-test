'use client';
import React, { useEffect, useState } from "react";
import { getCartCount, subscribe } from "./cartStore";

export function Header() {
  const [cartCount, setCartCount] = useState(() => getCartCount());

  useEffect(() => {
    const unsub = subscribe((c) => setCartCount(c));
    return () => {
      unsub();
    };
  }, []);

  return (
    <header className="ui:flex ui-items-center ui-justify-between ui-px-6 ui-py-4 ui-bg-neutral-900 ui-text-white">
      <div className="ui-flex ui-items-center ui-gap-4">
        <a className="ui-font-bold ui-text-lg" href="/">
          Main Shell
        </a>
        <nav className="ui-flex ui-gap-3">
          <a
            href="/blog"
            className="ui-text-sm ui-opacity-80 hover:ui-opacity-100"
          >
            Blog
          </a>
          <a
            href="/shop"
            className="ui-text-sm ui-opacity-80 hover:ui-opacity-100"
          >
            Shop
          </a>
        </nav>
      </div>

      <div className="ui-flex ui-items-center ui-gap-4">
        <button
          aria-label="open-cart"
          className="ui-bg-neutral-800 ui-px-3 ui-py-1 ui-rounded"
        >
          Cart <span className="ui-ml-2 ui-font-medium">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
