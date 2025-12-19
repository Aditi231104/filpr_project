import { useState } from "react";
import API from "../services/api";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const subscribe = async () => {
    if (!email) {
      alert("Please enter email");
      return;
    }

    try {
      await API.post("/newsletter", { email });
      alert("Subscribed successfully!");
      setEmail("");
    } catch (err) {
      alert("Error subscribing");
    }
  };

  return (
    <section className="newsletter-bg">
      <div className="newsletter-overlay">
        <h2>Subscribe to our Newsletter</h2>

        <div className="newsletter">
          <input
            placeholder="Enter Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button class="btn" onClick={subscribe}>Subscribe</button>
        </div>
      </div>
    </section>
  );
}
