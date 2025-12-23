import { useParams, Link } from "react-router-dom";

const products = [
  { id: 1, name: "Aviator Sunglasses", price: 25, img: "/p1.jpg" },
  { id: 2, name: "Classic Wire Frame", price: 30, img: "/p2.jpg" },
  { id: 3, name: "Square Black Frame", price: 20, img: "/p3.jpg" },
  { id: 4, name: "Modern Blue Frame", price: 28, img: "/p4.jpg" },
  { id: 5, name: "Retro Round Gold", price: 26, img: "/p5.jpg" },
  { id: 6, name: "Cat Eye Frame", price: 32, img: "/p6.jpg" },
];

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <div style={{ padding: 80 }}>Product not found</div>;
  }

  return (
    <div style={{ padding: 80 }}>
      <Link to="/products">← Back to products</Link>

      <h1 style={{ marginTop: 20 }}>{product.name}</h1>

      <img
        src={product.img}
        alt={product.name}
        style={{
          width: 400,
          maxWidth: "100%",
          borderRadius: 16,
          marginTop: 20,
        }}
      />

      <h2 style={{ marginTop: 20 }}>${product.price}</h2>

      <button className="btn btn--primary" style={{ marginTop: 20 }}>
        Add to cart
      </button>
    </div>
  );
}

export default ProductDetails;
