import { useContext } from "react";
import { UserContext } from "../context/userContext";

function About() {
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
          maxWidth: "850px",
          margin: "0 auto",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
          About This Project
        </h1>

        <p
          style={{
            lineHeight: "1.8",
            fontSize: "18px",
            textAlign: "justify",
            marginBottom: "20px",
          }}
        >
          This project is built using <b>React</b> and demonstrates the use of
          <b> React Router </b> and <b>Context API</b>. It is a simple
          multi-page application where users can navigate between different
          pages without reloading the browser.
        </p>

        <p
          style={{
            lineHeight: "1.8",
            fontSize: "18px",
            textAlign: "justify",
            marginBottom: "30px",
          }}
        >
          The application uses <b>Context API</b> to manage a global theme.
          Users can switch between <b>Light Mode</b> and <b>Dark Mode</b> using
          the navigation bar, and the selected theme is applied across the
          entire application.
        </p>

        <h2 style={{ marginBottom: "15px" }}>Features</h2>

        <ul
          style={{
            lineHeight: "2",
            fontSize: "17px",
            paddingLeft: "25px",
          }}
        >
          <li>React Router for smooth page navigation</li>
          <li>Context API for global state management</li>
          <li>Dark / Light Theme Toggle</li>
          <li>Responsive Navigation Bar</li>
          <li>Dynamic User Information</li>
        </ul>
      </div>
    </div>
  );
}

export default About;