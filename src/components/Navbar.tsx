import { Menu } from "lucide-react";
import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "./ui/sheet";
import { Button } from "./ui/button";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isBlueNavbarPage = ['/about', '/contact'].includes(location.pathname);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'pt' : 'en';
    i18n.changeLanguage(newLang);
    document.documentElement.lang = newLang;
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled || isBlueNavbarPage ? 'bg-primary backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-20">
          <a href="/" className="flex items-center">
            <img src="/logohorizontalbranco.png" alt="Logo da Empresa" className="h-20" />
          </a>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-white hover:text-white/80 transition-colors"
            >
              {t('nav.home')}
            </Link>
            <Link 
              to="/about" 
              className="text-white hover:text-white/80 transition-colors"
            >
              {t('nav.about')}
            </Link>
            <Link 
              to="/projects" 
              className="text-white hover:text-white/80 transition-colors"
            >
              {t('nav.projects')}
            </Link>
            <Link 
              to="/contact" 
              className="text-white hover:text-white/80 transition-colors"
            >
              {t('nav.contact')}
            </Link>
            <button
              onClick={toggleLanguage}
              className="text-white hover:text-white/80 transition-colors px-3 py-1 rounded border border-white/20"
            >
              {i18n.language === 'en' ? 'PT' : 'EN'}
            </button>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-white"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="bg-primary">
                <div className="flex flex-col space-y-4 mt-8">
                  <Link 
                    to="/" 
                    className="text-lg text-white hover:text-white/80 transition-colors"
                  >
                    {t('nav.home')}
                  </Link>
                  <Link 
                    to="/about" 
                    className="text-lg text-white hover:text-white/80 transition-colors"
                  >
                    {t('nav.about')}
                  </Link>
                  <Link 
                    to="/projects" 
                    className="text-lg text-white hover:text-white/80 transition-colors"
                  >
                    {t('nav.projects')}
                  </Link>
                  <Link 
                    to="/contact" 
                    className="text-lg text-white hover:text-white/80 transition-colors"
                  >
                    {t('nav.contact')}
                  </Link>
                  <button
                    onClick={toggleLanguage}
                    className="text-white hover:text-white/80 transition-colors px-3 py-1 rounded border border-white/20 w-fit"
                  >
                    {i18n.language === 'en' ? 'PT' : 'EN'}
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;