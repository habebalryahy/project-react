// src/App.jsx
import { HashRouter, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Home from "./Home";
import WeatherApp from "./WeatherApp";
import CalculatorApp from "./CalculatorApp";
import RandomQuote from "./RandomQuote";
import BrazilPlayersGallery from "./BrazilPlayersGallery";
import FeaturesSection from "./FeaturesSection";
import DigitalClock from "./DigitalClock";
import TodoApp from "./TodoApp";
import About from "./About";
import Contact from "./Contact"

function App() {
  return (
    <HashRouter>
      {/* الهيدر في الأعلى */}
      <Header />

      {/* تغليف الصفحات بمسافة تحت الهيدر */}
      <div style={{ marginTop: "80px" }}>
        <Routes>
          
          <Route path="/" element={<Home />} />
          <Route path="/About" element ={<About/>}/>
          <Route path="/FeaturesSection" element={<FeaturesSection />} />
          <Route path="/Contact" element={<Contact/>} />
          <Route path="/WeatherApp" element={<WeatherApp />} />
          <Route path="/CalculatorApp" element={<CalculatorApp />} />
          <Route path="/brazil-gallery" element={<BrazilPlayersGallery />} />
          <Route path="/RandomQuote" element={<RandomQuote />} />
          <Route path="/DigitalClock" element={<DigitalClock />} />
          <Route path="/TodoApp" element={<TodoApp />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
