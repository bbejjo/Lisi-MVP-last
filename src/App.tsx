import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Tours from './components/Tours';


function App() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Tours />
        <Contact />
        
      </main>
      <Footer />
    </div>
  );
}

export default App;