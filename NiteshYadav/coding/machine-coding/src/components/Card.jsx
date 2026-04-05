import React from "react";

const Card = ({ v }) => {
  return (
    <div style={styles.card}>
      <img src={v.img?.[0]} alt={v.title} style={styles.image} />

      <div style={styles.content}>
        <h3 style={styles.title}>{v.title}</h3>

        <p style={styles.brand}>
          <strong>Brand:</strong> {v.brand}
        </p>

        <p style={styles.category}>
          <strong>Category:</strong> {v.category}
        </p>

        <p style={styles.price}>₹ {v.price}</p>

        <p style={styles.rating}>⭐ {v.rating}</p>

        <button style={styles.button}>Add to Cart</button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    width: "250px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    margin: "10px",
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  content: {
    padding: "10px",
  },
  title: {
    fontSize: "16px",
    margin: "0 0 8px 0",
  },
  brand: {
    fontSize: "14px",
    margin: "4px 0",
    color: "#555",
  },
  category: {
    fontSize: "14px",
    margin: "4px 0",
    color: "#777",
  },
  price: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "green",
    margin: "8px 0",
  },
  rating: {
    fontSize: "14px",
    marginBottom: "10px",
  },
  button: {
    width: "100%",
    padding: "8px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Card;
