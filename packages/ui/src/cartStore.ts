type Subscriber = (count: number) => void;

const CHANNEL_NAME = "mfe-cart";

let count = 0;
const subscribers = new Set<Subscriber>();

const bcSupported = typeof BroadcastChannel !== "undefined";
const channel = bcSupported ? new BroadcastChannel(CHANNEL_NAME) : null;

function notifyAll() {
  subscribers.forEach((s) => s(count));
  try {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("cart-updated", { detail: { count } }));
    }
  } catch (e) {
    // ignore
  }
}

if (channel) {
  channel.onmessage = (ev) => {
    if (typeof ev.data === "number") {
      count = ev.data;
      notifyAll();
    }
  };
}

export function getCartCount() {
  try {
    if (typeof window !== "undefined") {
      const stored = window.localStorage.getItem("mfe:cart:count");
      if (stored != null) count = Number(stored) || 0;
    }
  } catch (e) {}
  return count;
}

export function setCartCount(next: number) {
  count = next;
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("mfe:cart:count", String(count));
    }
  } catch (e) {}
  if (channel) channel.postMessage(count);
  notifyAll();
}

export function incrementCart(by = 1) {
  setCartCount(count + by);
}

export function subscribe(fn: Subscriber) {
  subscribers.add(fn);
  fn(count);
  return () => subscribers.delete(fn);
}
