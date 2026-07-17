import { useContext, useState } from "react";
import { UserContext } from "../context/userContext";

function Contact() {
  const { user } = useContext(UserContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      formData.name.trim() === "" ||
      formData.email.trim() === "" ||
      formData.message.trim() === ""
    ) {
      alert("⚠️ Please fill all the fields.");
      return;
    }

    alert("🎉 Thank you for contacting us!\n\nWe have received your message.");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }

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
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "15px" }}>
          Contact Us
        </h1>

        <p
          style={{
            textAlign: "center",
            color: user.darkTheme ? "#ccc" : "#555",
            marginBottom: "40px",
          }}
        >
          We'd love to hear from you! Feel free to reach out using the
          information below or send us a message.
        </p>

        <div style={{ marginBottom: "35px", lineHeight: "2" }}>

          <p>
            <strong>📧 Email:</strong> support@mywebsite.com
          </p>

          <p>
            <strong>📞 Phone:</strong> +91 20 7946 0958
          </p>

          <p>
            <strong>🕒 Working Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM
          </p>
        </div>

        <h2 style={{ marginBottom: "20px" }}>Send us a Message</h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid gray",
            }}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid gray",
            }}
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid gray",
              resize: "none",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "12px",
              border: "none",
              borderRadius: "8px",
              backgroundColor: "#4F46E5",
              color: "white",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;