import React from "react";

const Events = () => {
  const events = [
    { time: "5:00 PM", event: "Lighting of Diyas Ceremony" },
    { time: "6:30 PM", event: "Cultural Dance Performances" },
    { time: "7:00 PM", event: "Lakshmi Pooja Will Start." },
    { time: "8:00 PM", event: "Diwali Feast & Prasad" },
    { time: "8:30 PM", event: "Fireworks Show 🎆" },
    { time: "9:00 PM", event: "Live Music & DJ Night" },
    { time: "10:30 PM", event: "Closing Ceremony" },
  ];

  return (
    <div className="events-page">
      <h1>🎇 Diwali Festival 2025 - Events 🎇</h1>
      <div className="events-list">
        {events.map((item, index) => (
          <div className="event-item" key={index}>
            <span className="event-time">{item.time}</span>
            <span className="event-name">{item.event}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
