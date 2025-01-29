import { Building2, Leaf, Users } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

const OurVision = () => {
  const navigate = useNavigate();
  
  const values = [
    {
      icon: Building2,
      title: "Elevated Living Spaces",
      description: "Creating exceptional living environments that blend luxury with functionality.",
    },
    {
      icon: Leaf,
      title: "Sustainable Communities",
      description: "Building eco-conscious developments that respect and enhance their surroundings.",
    },
    {
      icon: Users,
      title: "Expert Guidance",
      description: "Providing professional expertise and personalized service at every step.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl font-display font-semibold text-primary animate-fadeIn">
            Our Vision
          </h2>
          <p className="text-lg text-estate-600 max-w-2xl mx-auto animate-fadeIn opacity-0 [animation-delay:200ms]">
            We are committed to crafting innovative and sustainable communities that redefine modern living.
          </p>
          <div className="w-24 h-0.5 bg-secondary mx-auto mt-6 animate-fadeIn opacity-0 [animation-delay:400ms]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center space-y-6 p-8 rounded-xl bg-estate-50 hover:bg-estate-100 transition-colors duration-300 animate-fadeIn opacity-0"
              style={{ animationDelay: `${(index + 3) * 200}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-primary">
                  {value.title}
                </h3>
                <p className="text-estate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center animate-fadeIn opacity-0" style={{ animationDelay: '1200ms' }}>
          <Button 
            onClick={() => navigate('/projects')}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full transition-all duration-300 hover:shadow-lg"
          >
            Explore Our Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default OurVision;