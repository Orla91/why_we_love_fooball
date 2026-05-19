import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <div>
        <h1>Nogometni Projekt</h1>
        <p>Stranica o nogometu, klubovima, igracima i povijesti igre.</p>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/players">Players</Link>
        <Link to="/clubs">Clubs</Link>
        <Link to="/history">History</Link>
        <Link to="/form">Form</Link>
      </nav>
    </header>
  );
}
