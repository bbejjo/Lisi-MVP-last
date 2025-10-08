import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // offset to avoid being hidden under the navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      setMenuOpen(false); // close menu after navigation
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <span
              className={`text-2xl font-bold transition-colors duration-300 ${
                scrolled ? 'text-neutral-800' : 'text-white'
              }`}
            >
              Lisiwine
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { label: 'მთავარი', id: 'home' },
              { label: 'ჩვენს შესახებ', id: 'about' },
              { label: 'ჩვენი კერძები', id: 'menu' },
              { label: 'ღვინო', id: 'tours' },
              { label: 'კონტაქტი', id: 'contact' },
            ].map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`transition-colors duration-200 font-medium ${
                  scrolled
                    ? 'text-neutral-700 hover:text-amber-600'
                    : 'text-white hover:text-amber-400'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="relative md:hidden">
            <button
              className={`p-2 transition-colors duration-200 ${
                scrolled ? 'text-neutral-700' : 'text-white'
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>

            {/* Floating Mobile Menu */}
            {menuOpen && (
              <div
                className={`absolute right-0 mt-2 w-48 rounded-2xl shadow-lg border p-4 space-y-3 animate-fadeIn transition-colors duration-300 ${
                  scrolled ? 'bg-white' : 'bg-neutral-900/90'
                }`}
              >
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'About Us', id: 'about' },
                  { label: 'Our Menu', id: 'menu' },
                  { label: 'Wines', id: 'tours' },
                  { label: 'Contact Us', id: 'contact' },
                ].map(({ label, id }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className={`block w-full text-left font-medium transition-colors duration-200 ${
                      scrolled
                        ? 'text-neutral-700 hover:text-amber-600'
                        : 'text-white hover:text-amber-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
