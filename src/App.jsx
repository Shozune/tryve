import React from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Signup from "./Signup";
import "./App.css";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="container">
      <img src="/logo.png" alt="Logo" className="logo" />
      <button className="button" onClick={() => navigate("/signup")}>
        Sign up
      </button>
      <button className="button">Login</button>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}
