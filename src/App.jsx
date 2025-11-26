import React, { useState } from "react";
import "./App.css";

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

function App() {
  // authModal can be: null | "signin" | "signup"
  const [authModal, setAuthModal] = useState(null);

  // closeAuth(null) will close modal, closeAuth("signup") will switch to signup, etc.
  const closeAuth = (next = null) => {
    setAuthModal(next);
  };

  return (
    <>
      <Header
        showSignIn={() => setAuthModal("signin")}
        showSignUp={() => setAuthModal("signup")}
      />

      {/* Auth modals */}
      {authModal === "signin" && <SignIn closeAuth={closeAuth} />}
      {authModal === "signup" && <SignUp closeAuth={closeAuth} />}

      {/* Main page sections */}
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

export default App;
