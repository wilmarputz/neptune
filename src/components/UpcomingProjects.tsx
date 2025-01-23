import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

const UpcomingProjects = () => {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="relative group overflow-hidden rounded-2xl">
        <img
          src="https://images.unsplash.com/photo-1487958449943-2429e8be8625"
          alt="Modern construction project"
          className="w-full h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-display text-white">
            Upcoming Projects
          </h2>
          <div className="w-24 h-1 bg-white" />
        </div>
        
        <p className="text-lg text-white/90 leading-relaxed">
          Discover our vision for the future of urban living. Our upcoming projects represent the pinnacle of architectural innovation and sustainable design, creating spaces that inspire and enhance communities.
        </p>
        
        <p className="text-lg text-white/90 leading-relaxed">
          Each project is meticulously planned to deliver exceptional quality and timeless elegance, setting new standards in modern construction and urban development.
        </p>
        
        <Link to="/projects">
          <Button className="group bg-white hover:bg-primary text-secondary hover:text-white mt-8">
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default UpcomingProjects;