import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Saarthi from "./pages/Saarthi";
import AilaVoice from "./pages/Aila-Voice";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/saarthi" element={<Saarthi />} />
          <Route path="/aila-voice" element={<AilaVoice />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;