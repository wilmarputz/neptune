import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import SearchBar from "./SearchBar";

const Hero = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative z-10 container mx-auto px-8 text-center">
        <h1 className="text-6xl md:text-7xl font-display text-white mb-8 leading-tight max-w-4xl mx-auto">
          Creating Exceptional Spaces
        </h1>
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          We design and build innovative spaces that inspire and transform.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg"
            className="bg-white text-black hover:bg-white/90"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-black"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;