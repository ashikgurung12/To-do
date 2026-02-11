import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Categories from "./components/Categories";
import About from "./components/About";

import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Services from "./components/Services";
import StrategicConsulting from "./components/StrategicConsulting";
import CustomDevelopment from "./components/CustomDevelopment";
import UIUXDesign from "./components/UIUXDesign";
import MobileDevelopment from "./components/MobileDevelopment";
import DataSolutions from "./components/DataSolutions";
import SecurityAudit from "./components/SecurityAudit";
import Contact from "./components/Contact";
import StartTrial from "./components/StartTrial";
import SignUp from "./components/Signup";
import SignIn from "./components/SignIn";
import Profile from "./components/Profile";

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        {/* 
         <Route path="/contact" element={<Contact />} />
         */}
        <Route path="/services/consulting" element={<StrategicConsulting />} />
        <Route path="/services/development" element={<CustomDevelopment />} />
        <Route path="/services/design" element={<UIUXDesign />} />
        <Route path="/services/mobile" element={<MobileDevelopment />} />
        <Route path="/services/data" element={<DataSolutions />} />
        <Route path="/services/security" element={<SecurityAudit />} />
        <Route path="/contact" element={<Contact />} />
        {/* for START TRAIL */}
        <Route path="/start-trial" element={<StartTrial />} />


        <Route path="/register" element={<SignUp />} />
        <Route path="/login" element={<SignIn/>} />
        <Route path="/profile" element={<Profile/>} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
