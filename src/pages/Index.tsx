import Hero from "@/components/Hero";
import FeaturedProject from "@/components/FeaturedProject";
import ProjectList from "@/components/ProjectList";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-5xl font-display text-estate-800 mb-16 text-center">Featured Project</h2>
          <FeaturedProject />
        </div>
      </section>

      <section className="py-32 bg-estate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <ProjectList />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;