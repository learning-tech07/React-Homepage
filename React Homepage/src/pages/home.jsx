import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/userContext";

function Home() {
  const { user } = useContext(UserContext);

  return (
    <div
      style={{
        backgroundColor: user.darkTheme ? "#121212" : "#ffffff",
        color: user.darkTheme ? "#ffffff" : "#000000",
        minHeight: "80vh",
        padding: "50px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "42px", marginBottom: "15px" }}>
          Welcome, {user.name} 👋
        </h1>

        <h2 style={{ color: "#4F46E5", marginBottom: "20px" }}>
          Learn React with React Router & Context API
        </h2>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.8",
            maxWidth: "700px",
            margin: "0 auto 40px",
          }}
        >
          This project demonstrates how <strong>React Router</strong> and{" "}
          <strong>Context API</strong> work together to build a modern
          Single-Page Application (SPA). It features page navigation,
          global theme management, and reusable React components.
        </p>

        <h2 style={{ marginBottom: "20px" }}>✨ Project Features</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              padding: "20px",
              border: "1px solid gray",
              borderRadius: "10px",
            }}
          >
            <h3>🚀 React Router</h3>
            <p>Navigate between pages without reloading the browser.</p>
          </div>

          <div
            style={{
              padding: "20px",
              border: "1px solid gray",
              borderRadius: "10px",
            }}
          >
            <h3>🎨 Context API</h3>
            <p>Manage Dark & Light theme globally across the application.</p>
          </div>

          <div
            style={{
              padding: "20px",
              border: "1px solid gray",
              borderRadius: "10px",
            }}
          >
            <h3>⚛️ React Hooks</h3>
            <p>Built using useState and useContext for state management.</p>
          </div>

          <div
            style={{
              padding: "20px",
              border: "1px solid gray",
              borderRadius: "10px",
            }}
          >
            <h3>📱 Responsive UI</h3>
            <p>Simple, clean and beginner-friendly user interface.</p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          <Link
            to="/about"
            style={{
              textDecoration: "none",
              backgroundColor: "#4F46E5",
              color: "white",
              padding: "12px 24px",
              borderRadius: "8px",
            }}
          >
            Learn More
          </Link>

          <Link
            to="/contact"
            style={{
              textDecoration: "none",
              backgroundColor: "#4F46E5",
              color: "white",
              padding: "12px 24px",
              borderRadius: "8px",
            }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;