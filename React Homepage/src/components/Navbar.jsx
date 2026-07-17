import { Link } from "react-router-dom";
import React, { useContext } from "react";
import { UserContext } from "../context/userContext";

function Navbar() {
  const { user, toggleTheme } = useContext(UserContext);
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#4F46E5",
        color: "white",
        padding: "15px",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h2>My Website</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link
          to="/"
          style={{ color: "white", textDecoration: "none" }}
        >
          Home
        </Link>

        <Link
          to="/about"
          style={{ color: "white", textDecoration: "none" }}
        >
          About
        </Link>
        <Link
          to="/contact"
          style={{ color: "white", textDecoration: "none" }}
        >
          Contact
        </Link>
        
      </div>

      <button
        onClick={toggleTheme}
        style={{
          backgroundColor:"black",
          padding: "8px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          color: "#ffffff" 
        }}
      >
        {user.darkTheme ? "Light Theme" : "Dark Theme"}
      </button>
    </nav>
  );
}

export default Navbar;