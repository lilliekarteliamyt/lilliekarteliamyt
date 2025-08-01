import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-black border-b border-white/25 px-[7.6923%] py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <h1 className="heading-2 text-white font-bold">
            REGILATOR TECH
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection('home')}
            className="body-medium text-gray-400 hover:text-white transition-colors duration-300"
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('services')}
            className="body-medium text-gray-400 hover:text-white transition-colors duration-300"
          >
            Services
          </button>
          <button 
            onClick={() => scrollToSection('games')}
            className="body-medium text-gray-400 hover:text-white transition-colors duration-300"
          >
            Games
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="body-medium text-gray-400 hover:text-white transition-colors duration-300"
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="body-medium text-gray-400 hover:text-white transition-colors duration-300"
          >
            Contact
          </button>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn-primary"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black border-b border-white/25 py-4">
          <nav className="flex flex-col gap-4 px-[7.6923%]">
            <button 
              onClick={() => scrollToSection('home')}
              className="body-medium text-gray-400 hover:text-white transition-colors duration-300 text-left"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="body-medium text-gray-400 hover:text-white transition-colors duration-300 text-left"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('games')}
              className="body-medium text-gray-400 hover:text-white transition-colors duration-300 text-left"
            >
              Games
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="body-medium text-gray-400 hover:text-white transition-colors duration-300 text-left"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="body-medium text-gray-400 hover:text-white transition-colors duration-300 text-left"
            >
              Contact
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="btn-primary mt-4 w-fit"
            >
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;