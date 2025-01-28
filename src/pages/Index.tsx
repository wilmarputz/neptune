import Hero from "@/components/Hero";
import FeaturedProject from "@/components/FeaturedProject";
import OurVision from "@/components/OurVision";
import UpcomingProjects from "@/components/UpcomingProjects";

const Index = () => {
  return (
    <div className="min-h-screen bg-primary">
      <Hero />
      
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-5xl font-display text-white mb-16 text-center">Featured Projects</h2>
          <FeaturedProject />
        </div>
      </section>

      <section className="py-32 bg-estate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <OurVision />
        </div>
      </section>

      <section className="py-32 bg-estate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <UpcomingProjects />
        </div>
      </section>
    </div>
  );
};

export default Index;