import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { findProduct, isDrink } from "./data";
export type Lang = "en" | "ar";
export type Selection = { size: number; milk: number; sweetness: number };
export type CartItem = Selection & {
  key: string;
  id: string;
  quantity: number;
};
const initial: Selection = { size: 0, milk: 0, sweetness: 0 };
export const defaultSelection = initial;
function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}
const validIds = (value: unknown): string[] =>
  Array.isArray(value)
    ? [
        ...new Set(
          value.filter(
            (id): id is string => typeof id === "string" && !!findProduct(id),
          ),
        ),
      ]
    : [];
function validCart(value: unknown): CartItem[] {
  return Array.isArray(value)
    ? value.filter(
        (x): x is CartItem =>
          !!x &&
          typeof x === "object" &&
          typeof x.key === "string" &&
          !!findProduct(x.id) &&
          Number.isInteger(x.quantity) &&
          x.quantity > 0 &&
          x.quantity <= 99 &&
          [0, 1].includes(x.size) &&
          [0, 1, 2].includes(x.milk) &&
          [0, 1, 2].includes(x.sweetness),
      )
    : [];
}
export function itemPrice(item: CartItem) {
  const p = findProduct(item.id)!;
  return p.price + (isDrink(p) ? item.size * 5 + (item.milk ? 3 : 0) : 0);
}
function useStoreValue() {
  const [lang, setLang] = useState<Lang>(() =>
    read<string>("mada-lang", "en") === "ar" ? "ar" : "en",
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    validCart(read("mada-cart", [])),
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    validIds(read("mada-favorites", [])),
  );
  const [recent, setRecent] = useState<string[]>(() =>
    validIds(read("mada-recent", [])),
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [quickId, setQuickId] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const [coupon, setCoupon] = useState(() =>
    read<string>("mada-coupon", "") === "MOMENTS10" ? "MOMENTS10" : "",
  );
  const [storageUnavailable, setStorageUnavailable] = useState(false);
  const t = (en: string, ar: string) => (lang === "ar" ? ar : en);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  useEffect(() => {
    try {
      for (const [key, value] of Object.entries({
        cart,
        favorites,
        recent,
        lang,
        coupon,
      }))
        localStorage.setItem("mada-" + key, JSON.stringify(value));
    } catch {
      setStorageUnavailable(true);
    }
  }, [cart, favorites, recent, lang, coupon]);
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(""), 3200);
      return () => clearTimeout(timer);
    }
  }, [toast]);
  const add = (
    id: string,
    quantity = 1,
    selection: Selection = initial,
    origin?: DOMRect,
  ) => {
    const product = findProduct(id);
    if (!product) return;
    const options = isDrink(product) ? selection : initial;
    const key = [id, options.size, options.milk, options.sweetness].join(":");
    setCart((items) => {
      const item = items.find((x) => x.key === key);
      return item
        ? items.map((x) =>
            x.key === key
              ? { ...x, quantity: Math.min(99, x.quantity + quantity) }
              : x,
          )
        : [...items, { id, key, quantity: Math.min(99, quantity), ...options }];
    });
    setToast(
      t(
        "A little happiness, added to your bag.",
        "أضفنا لحظة سعادة إلى حقيبتك.",
      ),
    );
    if (
      origin &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const target = document
        .querySelector("[data-cart-target]")
        ?.getBoundingClientRect();
      if (target) {
        const dot = document.createElement("div");
        dot.className = "flying-bean";
        document.body.appendChild(dot);
        const animation = dot.animate(
          [
            {
              left: origin.left + origin.width / 2 + "px",
              top: origin.top + "px",
              transform: "scale(1)",
              opacity: 1,
            },
            {
              left: target.left + target.width / 2 + "px",
              top: target.top + "px",
              transform: "scale(.3)",
              opacity: 0.1,
            },
          ],
          { duration: 650, easing: "cubic-bezier(.3,.1,.6,1)" },
        );
        animation.onfinish = () => dot.remove();
      }
    }
  };
  const toggleFavorite = (id: string) =>
    setFavorites((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
    );
  const view = (id: string) =>
    setRecent((ids) => [id, ...ids.filter((x) => x !== id)].slice(0, 6));
  const updateQuantity = (key: string, quantity: number) =>
    setCart((items) =>
      quantity <= 0
        ? items.filter((x) => x.key !== key)
        : items.map((x) =>
            x.key === key ? { ...x, quantity: Math.min(99, quantity) } : x,
          ),
    );
  const subtotal = cart.reduce(
    (sum, item) => sum + itemPrice(item) * item.quantity,
    0,
  );
  const discount = coupon === "MOMENTS10" ? subtotal * 0.1 : 0;
  return {
    lang,
    setLang,
    t,
    cart,
    setCart,
    cartOpen,
    setCartOpen,
    quickId,
    setQuickId,
    favorites,
    toggleFavorite,
    recent,
    view,
    toast,
    setToast,
    add,
    updateQuantity,
    subtotal,
    discount,
    total: subtotal - discount,
    coupon,
    setCoupon,
    count: cart.reduce((s, i) => s + i.quantity, 0),
    storageUnavailable,
  };
}
const Store = createContext<ReturnType<typeof useStoreValue> | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const value = useStoreValue();
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
export function useStore() {
  const value = useContext(Store);
  if (!value) throw new Error("Store missing");
  return value;
}
