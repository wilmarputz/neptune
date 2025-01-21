import { Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "./ui/sheet";
import { Button } from "./ui/button";

const Navbar = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 
      isHomePage ? 'bg-transparent' : 'bg-white'
    }`}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-20">
          <a 
            href="/" 
            className={`text-2xl font-display transition-colors ${
              isHomePage && !scrolled ? 'text-white' : 'text-primary'
            }`}
          >
            Elite Real Estate
          </a>
          
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="/" 
              className={`transition-colors ${
                isHomePage && !scrolled ? 'text-white hover:text-white/80' : 'text-primary hover:text-secondary'
              }`}
            >
              Home
            </a>
            <a 
              href="/about" 
              className={`transition-colors ${
                isHomePage && !scrolled ? 'text-white hover:text-white/80' : 'text-primary hover:text-secondary'
              }`}
            >
              About
            </a>
            <a 
              href="/projects" 
              className={`transition-colors ${
                isHomePage && !scrolled ? 'text-white hover:text-white/80' : 'text-primary hover:text-secondary'
              }`}
            >
              Projects
            </a>
            <a 
              href="/contact" 
              className={`transition-colors ${
                isHomePage && !scrolled ? 'text-white hover:text-white/80' : 'text-primary hover:text-secondary'
              }`}
            >
              Contact
            </a>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={isHomePage && !scrolled ? 'text-white' : 'text-primary'}
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  <a href="/" className="text-lg">Home</a>
                  <a href="/about" className="text-lg">About</a>
                  <a href="/projects" className="text-lg">Projects</a>
                  <a href="/contact" className="text-lg">Contact</a>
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