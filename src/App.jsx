// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Mid from "./components/Mid";
import MoviesLoader from "./components/MoviesLoader";
import WatchTrailer from "./components/WatchTrailer";
import UpcomingTickets from "./components/UpcomingTickets";
import NewsLetter from "./components/NewsLetter";
import UpcomingEvents from "./components/UpcomingEvents";
import Footer from "./components/Footer";

import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";

function HomePage() {
  return (
    <>
      <Mid />
      <MoviesLoader />
      <WatchTrailer />
      <UpcomingTickets />
      <NewsLetter />
      <UpcomingEvents />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </>
  );
}
