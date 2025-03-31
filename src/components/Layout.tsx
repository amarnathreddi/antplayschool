
import React, { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, Mail, Facebook, Instagram, Youtube, MessageSquare } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import CookieConsent from './CookieConsent';
import ScrollToTop from './ScrollToTop';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/programs', label: 'Programs' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/admissions', label: 'Admissions' },
  { path: '/contact', label: 'Contact Us' },
];

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img 
              src="/lovable-uploads/e39dea18-d554-40d6-81c2-7ad3b166c8e6.png" 
              alt="Ant Play School Logo" 
              className="h-16 w-16"
            />
            <span className="ml-2 text-xl md:text-2xl font-display text-preschool-blue">
              Ant Play School
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <NavLink 
                key={link.path} 
                to={link.path}
                className={({ isActive }) => 
                  isActive ? "nav-link nav-link-active" : "nav-link"
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/admin">
              <Button variant="outline" size="sm" className="ml-4 border-preschool-blue text-preschool-blue hover:bg-preschool-blue hover:text-white">
                Admin Login
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 hover:text-preschool-blue"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-white py-4 px-4 shadow-inner">
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive ? "nav-link nav-link-active block py-2" : "nav-link block py-2"
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <Link 
                  to="/admin"
                  className="block py-2 text-preschool-blue font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin Login
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-preschool-blue text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-display mb-4">Ant Play School</h3>
              <p className="mb-4">Grow Little By Little</p>
              <div className="flex space-x-4 mt-6">
                <a href="#" className="hover:text-preschool-yellow transition-colors">
                  <Facebook size={24} />
                </a>
                <a href="#" className="hover:text-preschool-yellow transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="#" className="hover:text-preschool-yellow transition-colors">
                  <Youtube size={24} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-display mb-4">Contact Us</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Phone size={18} className="mr-2" />
                  <span>+91 9876543210</span>
                </div>
                <div className="flex items-center">
                  <Mail size={18} className="mr-2" />
                  <span>antplayschool@gmail.com</span>
                </div>
                <address className="not-italic">
                  123 Education Street, Learning City, 
                  <br />
                  State - 500001
                </address>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-display mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link 
                      to={link.path}
                      className="hover:text-preschool-yellow transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-blue-400 mt-8 pt-8 text-center">
            <p>&copy; {new Date().getFullYear()} Ant Play School. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Quick Chat WhatsApp Button */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-40"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare size={24} />
      </a>

      <CookieConsent />
    </div>
  );
};

export default Layout;
