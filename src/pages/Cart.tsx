import { useEffect, useMemo, useState } from "react";

type CartItem = {
  id: number;
  name: string;
  price: number;
  img: string;
  quantity: number;
};

function Cart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  function refresh() {
    const stored = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(stored);
  }

  function save(next: CartItem[]) {
    localStorage.setItem("cart", JSON.stringify(next));
    setCart(next);
    window.dispatchEvent(new Event("cart:updated"));
  }

  useEffect(() => {
    refresh();

    const onUpdated = () => refresh();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "cart") refresh();
    };

    window.addEventListener("cart:updated", onUpdated);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("cart:updated", onUpdated);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  function inc(id: number) {
    const next = cart.map((it) =>
      it.id === id ? { ...it, quantity: it.quantity + 1 } : it
    );
    save(next);
  }

  function dec(id: number) {
    const next = cart.map((it) =>
      it.id === id ? { ...it, quantity: Math.max(1, it.quantity - 1) } : it
    );
    save(next);
  }

  function removeItem(id: number) {
    const next = cart.filter((it) => it.id !== id);
    save(next);
  }

  function clear() {
    save([]);
  }

  return (
    <div
      style={{ padding: 40, maxWidth: 900, margin: "0 auto", backgroundColor: "#f6f7fb", minHeight: "100vh",}}
    >
      <h1>Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id}style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, background: "#fff", padding: 12, borderRadius: 12, marginTop: 12,}}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img src={item.img} alt={item.name} style={{ width: 70, height: 70, objectFit: "cover", borderRadius: 12 }}/>
                <div>
                  <div style={{ fontWeight: 700 }}>{item.name}</div>
                  <div>${item.price.toFixed(2)}</div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button className="qty-btn" onClick={() => dec(item.id)}>
                  -
                </button>

                <span className="qty-number">{item.quantity}</span>

                <button className="qty-btn" onClick={() => inc(item.id)}>
                  +
                </button>

                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div
            style={{ marginTop: 16, background: "#fff", padding: 12, borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center", }}>
            <strong>Total: ${total.toFixed(2)}</strong>

            <button className="clear-btn" onClick={clear}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
