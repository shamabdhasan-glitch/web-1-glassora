import { useParams, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";

type Product = {
  name: string;
  price: string;
  colors: { name: string; image: string }[];
  sizes: string[];
};

const products: Record<string, Product> = {
  "1": {
    name: "Aviator Sunglasses",
    price: "$25",
    colors: [
      { name: "Black", image: "/p1-black.jpg" },
      { name: "Silver", image: "/p1.jpg" },
    ],
    sizes: ["Small", "Medium", "Large"],
  },
  "2": {
    name: "Classic Wire Frame",
    price: "$30",
    colors: [
      { name: "Gold", image: "/p2-gold.jpg" },
      { name: "Black", image: "/p2.jpg" },
    ],
    sizes: ["Medium", "Large"],
  },
  "3": {
    name: "Square Black Frame",
    price: "$20",
    colors: [{ name: "Black", image: "/p3.jpg" }],
    sizes: ["Small", "Medium"],
  },
  "4": {
    name: "Modern Blue Frame",
    price: "$28",
    colors: [
      { name: "Blue", image: "/p4.jpg" },
      { name: "Gray", image: "/p4-gray.jpg" },
    ],
    sizes: ["Medium"],
  },
  "5": {
    name: "Retro Round Gold",
    price: "$26",
    colors: [{ name: "Black", image: "/p5.jpg" }],
    sizes: ["Small", "Medium"],
  },
  "6": {
    name: "Cat Eye Frame",
    price: "$32",
    colors: [
      { name: "Gray", image: "/p6.jpg" },
      { name: "Brown", image: "/p6-brown.jpg" },
    ],
    sizes: ["Medium", "Large"],
  },


"7": {
  name: "New Glasses 7",
  price: "$29",
  colors: [{ name: "Black", image: "/p7.jpg" }],
  sizes: ["Small", "Medium"],
},

"8": {
  name: "New Glasses 8",
  price: "$35",
  colors: [{ name: "Brown", image: "/p8.jpg" }],
  sizes: ["Medium", "Large"],
},














};

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = id ? products[id] : undefined;

  const firstColor = useMemo(() => product?.colors?.[0]?.name ?? "", [product]);
  const [color, setColor] = useState(firstColor);
  const [size, setSize] = useState("");

  if (!product) return <p style={{ padding: "80px" }}>Product not found</p>;

  const selected =
    product.colors.find((c) => c.name === color) ?? product.colors[0];

  return (
    <div className="pd">
      {/* LEFT */}
      <div className="pd__card">
        <img className="pd__img" src={selected.image} alt={product.name} />
      </div>

      {/* RIGHT */}
      <div className="pd__info">
        <h2 className="pd__title">{product.name}</h2>
        <p className="pd__price">Starting at {product.price}</p>

        {/* COLORS */}
        <div className="pd__section">
          <p className="pd__label">Color</p>
          <div className="pd__pills">
            {product.colors.map((c) => (
              <button
                key={c.name}
                onClick={() => setColor(c.name)}
                className={`pd__pill ${
                  color === c.name ? "pd__pill--active" : ""
                }`}
                type="button"
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* SIZE */}
        <div className="pd__section">
          <p className="pd__label">Size</p>
          <select
            className="pd__select"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option value="">Select size</option>
            {product.sizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ Add to Cart (يحفظ Array + quantity وينقلك) */}
        <button
          className="btn btn--primary"
          style={{ marginTop: "22px" }}
          onClick={() => {
            const cartItem = {
              id,
              name: product.name,
              price: product.price,
              image: selected.image,
              color,
              size,
              quantity: 1,
            };

            const existing = JSON.parse(
              localStorage.getItem("cartItems") || "[]"
            );

            const updated = [...existing, cartItem];

            localStorage.setItem("cartItems", JSON.stringify(updated));

            navigate("/cart");
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
