import React from 'react';
import { Mail, Phone, Linkedin, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Angelo Rosa</h3>
            <p className="text-gray-600 text-sm">
              Product Designer com mais de 10 anos de experiência na criação de soluções digitais de alto impacto.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://portifolio-arcreator.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600 text-sm flex items-center space-x-1"
                >
                  <span>Portfólio Principal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/angelowz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600 text-sm flex items-center space-x-1"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
              Contato
            </h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gray-600" />
                <a
                  href="mailto:angelorosa@gmail.com"
                  className="text-gray-600 hover:text-blue-600 text-sm"
                >
                  angelorosa@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-600" />
                <a
                  href="tel:+5541996202282"
                  className="text-gray-600 hover:text-blue-600 text-sm"
                >
                  +55 41 99620-2282
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 pt-8">
          <p className="text-center text-gray-600 text-sm">
            © 2024 Angelo Guimarães Rosa. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
