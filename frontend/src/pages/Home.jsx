
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home">
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-tag">EVENT FEEDBACK PLATFORM</p>

          <h1>
            Every Event Deserves
            <span> Great Feedback.</span>
          </h1>

          <p className="hero-description">
            Share your experience, express your thoughts and help
            us make every event better.
          </p>

          <Link to="/events" className="hero-btn">
            Explore Events
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
