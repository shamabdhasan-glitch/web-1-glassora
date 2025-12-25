 import { useEffect, useState } from "react";
type CartItem = {
  id: string;
  name: string;
  price: string;
  image: string;
  color: string;
  size: string;
  quantity: number;
};

function Cart() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cartItems") || "[]");
    setItems(data);
  }, []);

  const updateStorage = (newItems: CartItem[]) => {
    setItems(newItems);
    localStorage.setItem("cartItems", JSON.stringify(newItems));
  };

  const increaseQty = (index: number) => {
    const newItems = [...items];
    newItems[index].quantity += 1;
    updateStorage(newItems);
  };

  const decreaseQty = (index: number) => {
    const newItems = [...items];
    if (newItems[index].quantity > 1) {
      newItems[index].quantity -= 1;
      updateStorage(newItems);
    }
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    updateStorage(newItems);
  };

  const total = items.reduce((sum, item) => {
    const numPrice = Number(item.price.replace("$", ""));
    return sum + numPrice * item.quantity;
  }, 0);

  if (items.length === 0)
    return (
      <div style={{ padding: "80px" }}>
        <h1>Cart</h1>
        <p>Your cart is empty 🛒</p>
      </div>
    );

  return (
    <div style={{ padding: "80px" }}>
      <h1 style={{ fontSize: "40px", marginBottom: "30px" }}>Cart</h1>

      {items.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            gap: "30px",
            alignItems: "center",
            padding: "25px",
            border: "1px solid #ddd",
            borderRadius: "14px",
            marginBottom: "20px",
            maxWidth: "900px",
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{
              width: "160px",
              height: "120px",
              objectFit: "contain",
              borderRadius: "10px",
              background: "#f8f8f8",
              padding: "10px",
            }}
          />

          <div style={{ flex: 1 }}>
            <h2 style={{ margin: 0 }}>{item.name}</h2>

            <p style={{ margin: "8px 0" }}>
              <b>Price:</b> {item.price}
            </p>

            <p style={{ margin: "6px 0" }}>
              <b>Color:</b> {item.color}
            </p>

            <p style={{ margin: "6px 0" }}>
              <b>Size:</b> {item.size}
            </p>

            {/* Quantity */}
            <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
              <button onClick={() => decreaseQty(index)}>➖</button>
              <b>{item.quantity}</b>
              <button onClick={() => increaseQty(index)}>➕</button>
            </div>
          </div>

          {/* Remove */}
          <button
            onClick={() => removeItem(index)}
            style={{
              background: "transparent",
              border: "none",
              fontSize: "18px",
              cursor: "pointer",
              color: "red",
            }}
          >
            Remove
          </button>
        </div>
      ))}

      <h2 style={{ marginTop: "40px" }}>Total: ${total}</h2>
    </div>
  );
}

export default Cart;
