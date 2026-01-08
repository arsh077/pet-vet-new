import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, PawPrint, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
            const element = document.getElementById(id);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Services', id: 'services' },
    { name: 'Biography', id: 'bio' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200 overflow-x-hidden">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-slate-950/80 backdrop-blur-md border-slate-800 py-4'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-brand-500 rounded-lg group-hover:bg-brand-400 transition-colors">
              <PawPrint className="text-white h-6 w-6" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">Pet n' Vet</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium text-slate-300 hover:text-brand-400 transition-colors"
              >
                {link.name}
              </button>
            ))}
            <Link to="/admin" className="text-xs font-semibold text-slate-500 hover:text-slate-300 uppercase tracking-widest ml-4">
              Staff Login
            </Link>
            <button
               onClick={() => scrollToSection('contact')}
               className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-brand-900/20"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-slate-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900 border-b border-slate-800 p-6 flex flex-col gap-4 shadow-2xl">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-left text-lg font-medium text-slate-300 hover:text-brand-400"
              >
                {link.name}
              </button>
            ))}
            <Link to="/admin" className="text-left text-lg font-medium text-slate-500">
              Staff Login
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12 mt-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <PawPrint className="text-brand-500 h-6 w-6" />
                <span className="text-xl font-bold text-white">Pet n' Vet Support Services</span>
              </div>
              <p className="text-slate-400 leading-relaxed max-w-sm">
                Bringing loving, skilled, and compassionate animal care to your home. Specialized medical support for your beloved family members.
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Contact Info</h3>
              <ul className="space-y-3 text-slate-400">
                <li className="flex items-start gap-3">
                    <span>📍</span>
                    <span>{COMPANY_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                    <span>📞</span>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-brand-400">{COMPANY_INFO.phone}</a>
                </li>
                 <li className="flex items-center gap-3">
                    <span>📠</span>
                    <span>{COMPANY_INFO.fax} (Fax)</span>
                </li>
                <li className="flex items-center gap-3">
                    <span>✉️</span>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-brand-400">{COMPANY_INFO.email}</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Certifications</h3>
              <div className="flex flex-col gap-3">
                 <div className="flex items-center gap-3 text-slate-400">
                    <ShieldCheck className="text-brand-500 h-5 w-5" />
                    <span>California State Registered Vet Tech</span>
                 </div>
                 <div className="flex items-center gap-3 text-slate-400">
                    <ShieldCheck className="text-brand-500 h-5 w-5" />
                    <span>Member CVMA & SDCVMA</span>
                 </div>
                 <div className="flex items-center gap-3 text-slate-400">
                    <ShieldCheck className="text-brand-500 h-5 w-5" />
                    <span>Bonded & Insured</span>
                 </div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-900 mt-12 pt-8 text-center text-slate-600 text-sm">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;