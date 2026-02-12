import React from "react";
import Hero from "./sections/hero-section/Hero";
import About from "./sections/about-section/About";
import Contact from "./sections/contact-section/Contact";
import ScrollCurvedLine from "./components/models/ScrollCurvedLine";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Perfume from "./sections/perfume-section/Perfume";

const App = () => {
  return (
    <>
      {/* <Header /> */}
      <Hero />
      <Perfume />
      <About />
      {/* <ScrollCurvedLine /> */}
      <Contact />
      <Footer />
    </>
  );
};

export default App;
