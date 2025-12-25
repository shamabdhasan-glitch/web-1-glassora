import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="hero__left">
          <p className="hero__tag">FOR A LIMITED TIME!</p>

          <h1 className="hero__title">
            Find Your Perfect <span className="hero__highlight">Cartoon</span>{" "}
            Glasses
          </h1>

          <p className="hero__subtitle">Fun styles for Men, Women & Kids</p>

          {/* HERO BUTTONS (linked to router) */}
          <div className="hero__buttons">
            <Link to="/products" className="btn btn--primary">
              Shop eyeglasses
            </Link>

            <Link to="/login" className="btn btn--secondary">
              Start with a quiz
            </Link>
          </div>
        </div>

        <div className="hero__right">
          <img
            src="/hero-glasses.jpg"
            alt="Hero glasses"
            className="hero__image"
          />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <h2 className="categories__title">Shop by Category</h2>

        <div className="categories__grid">
          <div className="category-card">
            <img src="/men.jpg" alt="Men glasses" />
            <h3>Men</h3>
          </div>

          <div className="category-card">
            <img src="/women.jpg" alt="Women glasses" />
            <h3>Women</h3>
          </div>

          <div className="category-card">
            <img src="/kids.jpg" alt="Kids glasses" />
            <h3>Kids</h3>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured">
        <h2 className="featured__title">Featured Glasses</h2>

        <div className="featured__grid">
          <div className="product-card">
            <img src="/p1.jpg" alt="Aviator Sunglasses" />
            <h4>Aviator Sunglasses</h4>
            
          </div>

          <div className="product-card">
            <img src="/p2.jpg" alt="Classic Wire Frame" />
            <h4>Classic Wire Frame</h4>
            
          </div>

          <div className="product-card">
            <img src="/p3.jpg" alt="Square Black Frame" />
            <h4>Square Black Frame</h4>
            
          </div>

          <div className="product-card">
            <img src="/p4.jpg" alt="Modern Blue Frame" />
            <h4>Modern Blue Frame</h4>
            
          </div>

          <div className="product-card">
            <img src="/p5.jpg" alt="Retro Round Gold" />
            <h4>Retro Round Gold</h4>
            
          </div>

          <div className="product-card">
            <img src="/p6.jpg" alt="Cat Eye Frame" />
            <h4>Cat Eye Frame</h4>

<div className="product-card">
  <img src="/p7.jpg" alt="New Glasses 7" />
  <h4>New Glasses 7</h4>
</div>

<div className="product-card">
  <img src="/p8.jpg" alt="New Glasses 8" />
  <h4>New Glasses 8</h4>
</div>












            
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
