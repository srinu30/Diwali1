import React, { useState, useEffect } from "react";

const Home = () => {
  const [showFireworks, setShowFireworks] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  const diwaliDate = new Date("October 20, 2025 00:00:00").getTime();

  // Countdown Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = diwaliDate - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((distance % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, mins, secs });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [diwaliDate]);

  // Handle Celebration
  const handleCelebrate = () => {
    setShowFireworks(true);
    setShowImage(true);

    // Stop fireworks after 4 seconds, keep image visible
    setTimeout(() => {
      setShowFireworks(false);
    }, 4000);
  };

  return (
    <div className="page">
      <h1>🎆 Welcome to Diwali Festival 2025 🎆</h1>
      <p>Celebrate the festival of lights with joy, love, and happiness!</p>

      <div className="action-section">
        <button className="celebrate-btn" onClick={handleCelebrate}>
          Celebrate Now 🪔
        </button>

        <div className="countdown">
          <h3>🕒 Countdown to Diwali:</h3>
          <p>
            {timeLeft.days}d : {timeLeft.hours}h : {timeLeft.mins}m : {timeLeft.secs}s
          </p>
        </div>
      </div>

      {/* Fireworks (disappear after 4s) */}
      {showFireworks && (
        <div className="fireworks-container">
          <div className="firework"></div>
          <div className="firework"></div>
          <div className="firework"></div>
          <div className="firework"></div>
          <div className="firework"></div>
        </div>
      )}

      {/* Image (stays visible after celebration) */}
      {showImage && (
        <div className="diwali-image-container">
          <img
            src="https://asset.gecdesigns.com/img/wallpapers/happy-diwali-wishes-2025-greeting-card-with-golden-diya-and-floral-art-sr09092502-cover.webp"
            alt="Diwali Celebration"
            className="diwali-image"
          />
        </div>
      )}
    </div>
  );
};

export default Home;
