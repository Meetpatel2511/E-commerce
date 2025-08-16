import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Page/Home";
import Shop from "./Component/Shop";
import Navbar from "./Component/Navbar";
import About from "./Component/About";
import Footer from "./Component/Footer"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About/>}/>
      </Routes>
         <Footer />
    </Router>
  );
}

export default App;
