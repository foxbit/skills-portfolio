import React from 'react';
import { Mail, Phone, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-900/30 border-t border-zinc-800 mt-16 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Angelo Rosa</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Senior Product Designer com mais de 10 anos de experiência em produtos digitais complexos, unindo discovery rigoroso, Design Engineering e workflows agênticos de IA.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-zinc-100 mb-4 uppercase tracking-wider">
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://portifolio-arcreator.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white text-sm flex items-center space-x-2 transition-colors group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Portfólio Principal</span>
                  <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/angelowz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white text-sm flex items-center space-x-2 transition-colors group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-zinc-100 mb-4 uppercase tracking-wider">
              Contato
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 group">
                <div className="p-2 bg-zinc-800 rounded-lg text-zinc-400 group-hover:text-white group-hover:bg-indigo-600 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <a
                  href="mailto:angelorosa@gmail.com"
                  className="text-zinc-400 hover:text-white text-sm transition-colors"
                >
                  angelorosa@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-3 group">
                <div className="p-2 bg-zinc-800 rounded-lg text-zinc-400 group-hover:text-white group-hover:bg-indigo-600 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <a
                  href="tel:+5541996202282"
                  className="text-zinc-400 hover:text-white text-sm transition-colors"
                >
                  +55 41 99620-2282
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-800 pt-8">
          <p className="text-center text-zinc-600 text-sm">
            © 2026 Angelo Guimarães Rosa. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

