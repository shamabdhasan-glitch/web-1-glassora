import { Link } from "react-router-dom";

function Products() {
  return (
    <div className="featured">
      <h2 className="featured__title">All Products</h2>

      <div className="featured__grid">
        <Link to="/products/1" className="product-card">
          <img src="/p1.jpg" alt="Aviator Sunglasses" />
          <h4>Aviator Sunglasses</h4>
          
        </Link>

        <Link to="/products/2" className="product-card">
          <img src="/p2.jpg" alt="Classic Wire Frame" />
          <h4>Classic Wire Frame</h4>
        
        </Link>

        <Link to="/products/3" className="product-card">
          <img src="/p3.jpg" alt="Square Black Frame" />
          <h4>Square Black Frame</h4>
          
        </Link>

        <Link to="/products/4" className="product-card">
          <img src="/p4.jpg" alt="Modern Blue Frame" />
          <h4>Modern Blue Frame</h4>
          
        </Link>

        <Link to="/products/5" className="product-card">
          <img src="/p5.jpg" alt="Retro Round Gold" />
          <h4>Retro Round Gold</h4>
          
        </Link>

        <Link to="/products/6" className="product-card">
          <img src="/p6.jpg" alt="Cat Eye Frame" />
          <h4>Cat Eye Frame</h4>
        </Link>

        <Link to="/products/7" className="product-card">
  <img src="/p7.jpg" alt="New Glasses 7" />
  <h4>Red Child Glasses </h4>
</Link>

<Link to="/products/8" className="product-card">
  <img src="/p8.jpg" alt="New Glasses 8" />
  <h4>Bink Child Glasses </h4>
</Link>

      </div>
    </div>
  );
}

export default Products;
