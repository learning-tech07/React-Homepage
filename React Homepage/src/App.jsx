import { useContext } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { UserContext } from "./context/userContext";

function App() {
  const { user } = useContext(UserContext);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: user.darkTheme ? "#121212" : "#ffffff",
        color: user.darkTheme ? "#ffffff" : "#000000",
      }}
    >
      <Navbar />

      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <footer
        style={{
          backgroundColor: user.darkTheme ? "#1f1f1f" : "#4F46E5",
          color: "white",
          padding: "15px",
          textAlign: "center",
        }}
      >
        © 2026 My Website
      </footer>
    </div>
  );
}

export default App;