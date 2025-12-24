function About() {
  return (
    <div
      style={{ padding: "80px 40px", maxWidth: 900, margin: "0 auto",}}
    >
      <h1 style={{ marginBottom: 20 }}>Who's Glassora?</h1>

      <p style={{ fontSize: 16, lineHeight: 1.8, color: "#374151" }}>
        <strong>Glassora</strong> is an online eyewear store offering stylish and
        affordable glasses for men, women, and kids. We focus on providing
        comfortable designs and quality materials suitable for everyday use.
      </p>

      <p style={{ fontSize: 16, lineHeight: 1.8, color: "#374151", marginTop: 16, }} >
        At Glassora, we aim to make eyewear shopping easy and enjoyable by
        offering a variety of designs that fit different tastes and lifestyles.
        Our glasses are carefully selected to combine comfort, durability, and
        modern style.
      </p>

      <div style={{ marginTop: 40, background: "#f3efe8", padding: 24, borderRadius: 16, }} >
        
        <h2 style={{ marginBottom: 12 }}>Contact Information</h2>

        <p style={{ margin: "8px 0", color: "#374151" }}>
          <strong>Email:</strong> contact@glassora.com
        </p>

        <p style={{ margin: "8px 0", color: "#374151" }}>
          <strong>Phone:</strong> +972 567 012
        </p>

        <p style={{ marginTop: 10, color: "#374151", lineHeight: 1.7 }}>
          If you have any questions or need assistance, feel free to reach out to
          us. We are always happy to help and ensure you have a great shopping
          experience.
        </p>
      </div>
    </div>
  );
}

export default About;
