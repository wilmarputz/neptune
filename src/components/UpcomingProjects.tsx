import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

const UpcomingProjects = () => {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="relative group">
        <div className="absolute -top-4 -left-4 bg-secondary text-white px-4 py-2 rounded-lg z-10 font-semibold tracking-wider">
          UPCOMING PROJECT
        </div>
        <div className="overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1670791595135-c40b9f98e657?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Modern construction project"
            className="w-full h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </div>
      
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-display text-primary">
            BELLAMARY
          </h2>
          <div className="w-24 h-1 bg-secondary" />
        </div>
        
        <div className="bg-estate-100 p-6 rounded-lg border-l-4 border-secondary">
          <p className="text-lg text-estate-600 leading-relaxed">
            Discover our vision for the future of urban living. Our upcoming projects represent the pinnacle of architectural innovation and sustainable design, creating spaces that inspire and enhance communities.
          </p>
        </div>

        <div className="bg-estate-100 p-6 rounded-lg border-l-4 border-secondary">
          <p className="text-lg text-estate-600 leading-relaxed">
          Each project is meticulously planned to deliver exceptional quality and timeless elegance, setting new standards in modern construction and urban development.
          </p>
        </div>
        
        <Link to="/projects">
          <Button className="group bg-secondary hover:bg-primary text-white mt-8">
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default UpcomingProjects;