import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Players from "./pages/Players";
import Clubs from "./pages/Clubs";
import History from "./pages/History";
import Form from "./pages/Form";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/players" element={<Players />} />
            <Route path="/clubs" element={<Clubs />} />
            <Route path="/history" element={<History />} />
            <Route path="/form" element={<Form />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
