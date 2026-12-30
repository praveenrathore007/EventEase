function Events() {
  const events = [
    {
      id: 1,
      title: "Tech Conference 2026",
      category: "Technology",
      date: "January 15, 2027",
    },
    {
      id: 2,
      title: "Music Festival",
      category: "Entertainment",
      date: "January 20, 2027",
    },
    {
      id: 3,
      title: "Startup Meetup",
      category: "Business",
      date: "January 25, 2027",
    },
  ];

  return (
    <main className="events-page">
      <h1>Upcoming Events</h1>
      <p>Explore our upcoming events and share your experience.</p>

      <div className="events-container">
        {events.map((event) => (
          <div className="event-card" key={event.id}>
            <span>{event.category}</span>
            <h2>{event.title}</h2>
            <p>{event.date}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Events;