import React from "react";


const LightBackground = () => {
  const lights = Array.from({ length: 30 });
  return (
    <div className="lights-container">
      {lights.map((_, i) => (
        <div key={i} className="light"></div>
      ))}
    </div>
  );
};

export default LightBackground;
