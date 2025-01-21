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
      scrolled ? 'bg-primary/80 backdrop-blur-md shadow-sm' : 'bg-primary'
    }`}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-20">
          <a 
            href="/" 
            className="text-2xl font-display text-white"
          >
            Elite Real Estate
          </a>
          
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="/" 
              className="text-white hover:text-white/80 transition-colors"
            >
              Home
            </a>
            <a 
              href="/about" 
              className="text-white hover:text-white/80 transition-colors"
            >
              About
            </a>
            <a 
              href="/projects" 
              className="text-white hover:text-white/80 transition-colors"
            >
              Projects
            </a>
            <a 
              href="/contact" 
              className="text-white hover:text-white/80 transition-colors"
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
                  className="text-white"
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