import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Clínica', href: '#clinica' },
    { name: 'Especialidades', href: '#especialidades' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-brand-offwhite/90 backdrop-blur-sm border-b border-brand-sage/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <img src="/symbol.svg" alt="Oral Vita Logo" className="h-10 w-10" />
            <span className="text-brand-wine font-title text-2xl tracking-wider font-bold">ORAL VITA</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-brand-wine transition-colors font-body text-sm uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contato"
              className="bg-brand-wine text-white px-6 py-2 rounded-full font-body text-sm uppercase tracking-widest hover:bg-brand-wine/90 transition-all shadow-md hover:shadow-lg"
            >
              Agendar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-brand-wine p-2 focus:outline-none"
              aria-label="Toggle Menu"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar / Fullscreen Menu */}
      <div
        className={`fixed inset-0 bg-brand-wine z-50 transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out md:hidden flex flex-col items-center justify-center`}
      >
        <button
          onClick={toggleMenu}
          className="absolute top-6 right-6 text-white p-2"
        >
          <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col items-center space-y-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={toggleMenu}
              className="text-white text-2xl font-title tracking-widest uppercase hover:text-brand-sage transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contato"
            onClick={toggleMenu}
            className="mt-4 bg-white text-brand-wine px-10 py-4 rounded-full font-title text-xl uppercase tracking-widest"
          >
            Agendar Consulta
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
