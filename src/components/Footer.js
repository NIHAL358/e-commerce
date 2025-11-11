import React from 'react'

export default function Footer() {
  return (
  <footer 
      style={{
        backgroundColor: "#030606ff",
        textAlign: "center",
        padding: "1rem",
        fontSize: "0.9rem",
        color: "#555",
        borderTop: "1px solid #ddd",
        marginTop: "7px",
      }}
    >
      <p>&copy; 2025 Your Company Name. All rights reserved.</p>
      <p>
        <a href="/privacy" style={{ color: "#555", textDecoration: "none", margin: "0 8px" }}>
          Privacy Policy
        </a>
        |
        <a href="/terms" style={{ color: "#555", textDecoration: "none", margin: "0 8px" }}>
          Terms of Service
        </a>
        |
        <a href="/contact" style={{ color: "#555", textDecoration: "none", margin: "0 8px" }}>
          Contact
        </a>
      </p>
    </footer>
  )
}


