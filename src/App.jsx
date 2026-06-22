import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Hotels from './pages/industries/Hotels';
import Clinics from './pages/industries/Clinics';
import Events from './pages/industries/Events';
import HomePremium from './pages/industries/HomePremium';
import Customization from './pages/Customization';
import Process from './pages/Process';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="industrias">
            <Route path="hoteles" element={<Hotels />} />
            <Route path="clinicas" element={<Clinics />} />
            <Route path="eventos" element={<Events />} />
            <Route path="hogar-premium" element={<HomePremium />} />
          </Route>
          <Route path="personalizacion" element={<Customization />} />
          <Route path="proceso" element={<Process />} />
          <Route path="empresa" element={<About />} />
          <Route path="contacto" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
