
import { useEffect, useState } from "react";
import axios from "axios";

function AllFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);

  const fetchFeedback = async () => {
    try {
      const response = await axios.get(
        "https://eventease-backend-ghqs.onrender.com/api/feedback"
      );

      setFeedbacks(response.data.feedbacks);
    } catch (error) {
      console.log("Error fetching feedback:", error);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  return (
    <main className="events-page">
      <h1>Submitted Feedback</h1>
      <p>See what people are saying about our events.</p>

      <div className="events-container">
        {feedbacks.map((item) => (
          <div className="event-card" key={item._id}>
            <h2>{item.name}</h2>
            <p>{item.email}</p>
            <h3>{item.event}</h3>
            <p>{item.message}</p>
          </div>
        ))}
      </div>

      {feedbacks.length === 0 && (
        <p>No feedback submitted yet.</p>
      )}
    </main>
  );
}

export default AllFeedback;
