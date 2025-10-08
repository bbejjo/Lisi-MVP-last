import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="544087709_18047616584654963_2364051496049850509_n.jpg"
          alt="Restaurant ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-neutral-900/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-neutral-50 mb-6 tracking-tight">
          LisiWine
        </h1>

        <h2 className="lg:text-5xl sm:text-3xl font-bold text-neutral-50 mb-6 tracking-tight">მესხიშვილის მეღვინეობა</h2>

        <p className="text-xl sm:text-2xl text-neutral-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          ადგილი სადაც გამორჩეული სამზარეულო საუკეთესო ღვინოებს ხვდება, დახვეწილ ელეგანტურ ატმოსფეროში
        </p>
        {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={scrollToMenu}
            className="bg-amber-600 text-neutral-50 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-colors duration-200 transform hover:scale-105"
          >
            Explore Our Menu
          </button>
          <button className="border-2 border-neutral-50 text-neutral-50 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-neutral-50 hover:text-neutral-800 transition-all duration-200">
            Book a Table
          </button>
        </div> */}
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
        onClick={() => {
          const section = document.getElementById("about"); // replace with your section id
          section?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <ArrowDown className="w-6 h-6 text-neutral-300" />
      </div>

    </section>
  );
};

export default Hero;