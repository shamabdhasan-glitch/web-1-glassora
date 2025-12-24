export type CartItem = {
  id: string | number;
  title: string;
  price: number;
  quantity: number;
  image?: string;
};

const CART_KEY = "cart";

export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function setCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("cart:updated"));
}

export function addToCart(item: Omit<CartItem, "quantity">, qty = 1) {
  const cart = getCart();
  const existing = cart.find((x) => x.id === item.id);

  if (existing) existing.quantity += qty;
  else cart.push({ ...item, quantity: qty });

  setCart(cart);
}

export function removeFromCart(id: CartItem["id"]) {
  const cart = getCart().filter((x) => x.id !== id);
  setCart(cart);
}

export function updateQuantity(id: CartItem["id"], quantity: number) {
  const cart = getCart().map((x) =>
    x.id === id ? { ...x, quantity: Math.max(1, quantity) } : x
  );
  setCart(cart);
}

export function clearCart() {
  setCart([]);
}
