import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LightBackground from "./components/LightBackground";
import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Contact from "./pages/Contact";
import Login from "./components/Login";
import "./App.css";

const App = () => {
  const [user, setUser] = useState(localStorage.getItem("user"));

  return (
    <div className="App">
      <LightBackground />
      <Navbar user={user} setUser={setUser} />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/login"
            element={
              user ? <Navigate to="/" /> : <Login setUser={setUser} />
            }
          />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;
