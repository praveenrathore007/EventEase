
import { useState } from "react";
import axios from "axios";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    event: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    // Empty field validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.event ||
      !formData.message.trim()
    ) {
      setError("Please fill all fields!");
      return;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email!");
      return;
    }

    try {
      const response = await axios.post(
        "https://eventease-backend-ghqs.onrender.com/api/feedback",
        formData
      );

      setSuccess(response.data.message);

      setFormData({
        name: "",
        email: "",
        event: "",
        message: "",
      });
    } catch (error) {
      console.log(error);
      setError(
        error.response?.data?.message || "Something went wrong!"
      );
    }
  };

  return (
    <main className="feedback-page">
      <div className="feedback-content">
        <h1>Share Your Feedback</h1>
        <p>Your opinion helps us make every event better.</p>

        <form className="feedback-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <select
            name="event"
            value={formData.event}
            onChange={handleChange}
          >
            <option value="">Select an event</option>
            <option value="Tech Conference 2026">Tech Conference 2026</option>
            <option value="Music Festival">Music Festival</option>
            <option value="Startup Meetup">Startup Meetup</option>
          </select>

          <textarea
            name="message"
            placeholder="Write your feedback..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit">Submit Feedback</button>

          {success && <p>{success}</p>}
          {error && <p>{error}</p>}
        </form>
      </div>
    </main>
  );
}

export default Feedback;
