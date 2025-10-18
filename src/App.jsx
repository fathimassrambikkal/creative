import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Work from "./components/Work";
import Services from "./components/Services";
import Sprint from "./components/Sprint";      
import Contact from "./components/Contact"; 

import BecknPage from "./pages/Beckn";
import InnomationPage from "./pages/Innomation";
import NutriventiaPage from "./pages/Nutriventia";
import ProwizPage from "./pages/Prowiz";


function Landing() {
  return (
    <>
      <Navbar />
      <section id="home" className="min-h-screen">
        <Home />
      </section>
      <section id="about" className="min-h-screen">
        <About />
      </section>
     
      <section id="work" className="min-h-screen">
        <Work />
      </section>
      <section id="sprint" className="min-h-screen">
        <Sprint />
      </section>
       <section id="services" className="min-h-screen">
        <Services />
      </section>
      <section id="contact" className="min-h-screen">
        <Contact />
      </section>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/beckn" element={<BecknPage />} />
      <Route path="/innomation" element={<InnomationPage />} />
      <Route path="/nutriventia" element={<NutriventiaPage />} />
      <Route path="/prowiz" element={<ProwizPage />} />
    </Routes>
  );
}

export default App;
