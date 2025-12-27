import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/80 border-b border-zinc-800 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img src="/logo.png" alt="AR Logo" className="w-10 h-10 object-contain hover:scale-105 transition-transform" />
            <span className="text-xl font-bold text-zinc-100 hidden sm:inline group-hover:text-white transition-colors">
              My Skills Repository
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/job-analyzer"
              className="text-zinc-400 hover:text-white transition-colors font-medium text-sm tracking-wide hover:glow-text"
            >
              Match de vaga
            </Link>
            <Link
              to="/projects"
              className="text-zinc-400 hover:text-white transition-colors font-medium text-sm tracking-wide hover:glow-text"
            >
              Projetos
            </Link>
            <Link
              to="/skills"
              className="text-zinc-400 hover:text-white transition-colors font-medium text-sm tracking-wide hover:glow-text"
            >
              Habilidades
            </Link>

            <a
              href="https://portifolio-arcreator.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white text-zinc-950 rounded-full font-bold text-sm transition-transform hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/20"
            >
              Portfólio
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2 bg-zinc-950 border-t border-zinc-800">
            <Link
              to="/job-analyzer"
              className="block px-4 py-3 text-zinc-400 hover:bg-zinc-900 hover:text-white rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Match de vaga
            </Link>
            <Link
              to="/projects"
              className="block px-4 py-3 text-zinc-400 hover:bg-zinc-900 hover:text-white rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Projetos
            </Link>
            <Link
              to="/skills"
              className="block px-4 py-3 text-zinc-400 hover:bg-zinc-900 hover:text-white rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Habilidades
            </Link>

            <a
              href="https://portifolio-arcreator.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-3 text-zinc-950 bg-white font-bold rounded-lg transition-colors text-center mx-4 mt-4"
              onClick={() => setIsMenuOpen(false)}
            >
              Portfólio
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
