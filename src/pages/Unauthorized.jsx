import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>403 - Unauthorized</h1>
        <p style={styles.message}>You do not have permission to access this page.</p>
        <Link to="/" style={styles.link}>
          Go to Home
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#a83234",
  },
  card: {
    backgroundColor: "#fff",
    padding: "30px 40px",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    maxWidth: "400px",
    width: "100%",
  },
  heading: {
    fontSize: "2.5rem",
    color: "#e74c3c",
    marginBottom: "20px",
  },
  message: {
    fontSize: "1.2rem",
    color: "#555",
    marginBottom: "20px",
  },
  link: {
    fontSize: "1.2rem",
    color: "#3498db",
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default Unauthorized;
