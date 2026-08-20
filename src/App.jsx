import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import News from "./pages/News";
import Support from "./pages/Support";
import Devices from "./pages/Devices";
import MobileServices from "./pages/MobileServices";
import Profile from "./pages/Profile";

function App() {
  return (
    <Router>
      <div className="w-full min-h-screen bg-white text-[#0B2545]">
        {/* Navigation */}
        <nav className="flex gap-6 px-6 py-4 bg-[#0B2545] text-white">
          <Link to="/">Գլխավոր</Link>
          <Link to="/about">Մեր մասին</Link>
          <Link to="/news">Նորություններ</Link>
          <Link to="/support">Օգնություն</Link>
          <Link to="/devices">Սարքեր</Link>
          <Link to="/mobileservices">Բջջային ծառայություններ</Link>
          <Link to="/profile">Անձնական հաշիվ</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/news" element={<News />} />
          <Route path="/support" element={<Support />} />
          <Route path="/devices" element={<Devices />} />
          <Route path="/mobileservices" element={<MobileServices />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-[#01415f] text-white px-8 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Լոգո + սոցիալական */}
        <div className="flex flex-col items-start gap-6">
          <img 
            src="https://www.telecomarmenia.am/img/logo-light.svg?v=1" 
            alt="Telecom Armenia Logo" 
            className="h-14"
          />
          <div className="flex gap-6 text-3xl">   
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram hover:text-pink-400"></i>
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook hover:text-blue-400"></i>
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube hover:text-red-500"></i>
            </a>
          </div>
        </div>

        {/* Ընկերության մասին */}
        <div>
          <h3 className="text-lg font-bold mb-4">Ընկերության մասին</h3>
          <ul className="space-y-2">
            <li>Մեր մասին</li>
            <li>Կապի թանգարան</li>
            <li>Նորություններ</li>
            <li>Աշխատանք Տելեկոմ Արմենիայում</li>
            <li>Արդյունքներ և հաշվետվություններ</li>
            <li>Գործարար Էթիկա և Կոմպլայենս</li>
            <li>Կայուն զարգացում</li>
            <li>Բաժնետերերին</li>
          </ul>
        </div>

        {/* Տեղեկատվություն */}
        <div>
          <h3 className="text-lg font-bold mb-4">Տեղեկատվություն</h3>
          <ul className="space-y-2">
            <li>Ընդհանուր դրույթներ և պայմաններ</li>
            <li>Անվտանգություն</li>
            <li>E-shop պայմաններ</li>
            <li>Ապառիկ վաճառքի պայմաններ</li>
            <li>Առաքման պայմաններ</li>
            <li>Վաճառքի և սպասարկման կենտրոններ</li>
            <li>Ծածկույթ</li>
            <li>Բջջային ցանցի ծածկույթ</li>
            <li>Team ինտերնետի հասանելիության ծածկույթ</li>
            <li>Օգտակար փաստաթղթեր</li>
            <li>Գործընկերներին և մատակարարներին</li>
            <li>Գաղտնիության քաղաքականություն</li>
            <li>ՀՀ մարզերի կոդեր</li>
          </ul>
        </div>
      </div>

    
    </footer>
  );
}

export default App;
