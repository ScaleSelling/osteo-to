import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const serviceLinks = [
  { label: 'Osteopathic Manual Therapy', href: '/services/osteopathy' },
  { label: 'Registered Massage Therapy', href: '/services/rmt' },
  { label: 'Craniosacral Therapy', href: '/craniosacral-therapy-toronto' },
  { label: 'Visceral Manipulation', href: '/visceral-manipulation-toronto' },
  { label: 'Massage Therapy', href: '/massage-therapy-toronto' },
];

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300">
      <div
        className={`transition-all duration-300 overflow-hidden ${
          isScrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'
        }`}
      >
        <div className="bg-dark/95 text-white text-center py-2 text-xs sm:text-sm tracking-wide">
          <p>Direct billing available for most extended health care plans</p>
        </div>
      </div>

      <div className={`bg-white/70 backdrop-blur-xl shadow-sm supports-[backdrop-filter]:bg-white/60 transition-all duration-300 ${
        isScrolled ? 'shadow-md' : ''
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between items-center transition-all duration-300 ${
            isScrolled ? 'h-16' : 'h-20'
          }`}>
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/69722f864a6464f273539844.png" 
                alt="Toronto Osteopathy & Wellness" 
                className={`w-auto object-contain transition-all duration-300 ${
                  isScrolled ? 'h-11' : 'h-14'
                }`}
              />
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link
                to="/"
                className={`text-sm font-medium transition-colors ${
                  isActive('/') && location.pathname === '/' ? 'text-secondary font-semibold' : 'text-dark hover:text-secondary'
                }`}
              >
                Home
              </Link>

              <div ref={dropdownRef} className="relative">
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                    isActive('/services') || serviceLinks.some(l => isActive(l.href)) ? 'text-secondary font-semibold' : 'text-dark hover:text-secondary'
                  }`}
                >
                  Services <ChevronDown size={14} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {servicesOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                    <Link
                      to="/services"
                      className="block px-4 py-2.5 text-sm text-dark hover:bg-primary/5 hover:text-primary transition-colors font-medium"
                    >
                      All Services
                    </Link>
                    <div className="border-t border-gray-100 my-1" />
                    {serviceLinks.map(link => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary/5 hover:text-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive(link.href) ? 'text-secondary font-semibold' : 'text-dark hover:text-secondary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-md hover:shadow-xl transform hover:-translate-y-0.5">
                Book Appointment
              </a>
            </nav>

            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-dark p-2"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 border-t border-gray-100 absolute w-full shadow-lg backdrop-blur-xl">
          <nav className="flex flex-col p-4 gap-4">
            <Link
              to="/"
              className={`text-lg font-medium py-2 border-b border-gray-50 ${
                location.pathname === '/' ? 'text-secondary' : 'text-dark'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>

            <div className="border-b border-gray-50 pb-2">
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className={`text-lg font-medium py-2 flex items-center justify-between w-full ${
                  isActive('/services') ? 'text-secondary' : 'text-dark'
                }`}
              >
                Services <ChevronDown size={18} className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 space-y-2 mt-1">
                  <Link
                    to="/services"
                    className="block text-sm text-dark py-1.5 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    All Services
                  </Link>
                  {serviceLinks.map(link => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="block text-sm text-gray-600 py-1.5"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-lg font-medium py-2 border-b border-gray-50 ${
                   isActive(link.href) ? 'text-secondary' : 'text-dark'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-primary text-white text-center py-3 rounded-full font-medium mt-2 hover:bg-primary/90 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Your Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
